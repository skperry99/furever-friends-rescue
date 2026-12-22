import { useRef, useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPen, faEnvelope, faPaw } from "@fortawesome/free-solid-svg-icons";
import { animals } from "../helpers/animals";

export default function Form({ adoption = false, animal }) {
  const [review, setReview] = useState(null);
  const heading = useRef(null);
  const messageLabel = adoption ? "About your home" : "Message";

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReview(Object.fromEntries(data));
    heading.current.focus();
  }

  return (
    <section className="paper">
      <h2 ref={heading} tabIndex={-1}>
        <Icon icon={adoption ? faPaw : faEnvelope} />
        {review ? "Review your details" : adoption ? "Adoption interest" : "Write to us"}
      </h2>
      <form hidden={!!review} onSubmit={submit}>
        {adoption && !animal && (
          <label>Pet
            <select name="pet" required defaultValue="">
              <option value="" disabled>Choose a friend</option>
              {animals.map(pet => <option key={pet.id}>{pet.name}</option>)}
            </select>
          </label>
        )}
        <div className="names">
          <label>First name
            <input name="firstName" autoComplete="given-name" required pattern=".*\S.*" />
          </label>
          <label>Last name
            <input name="lastName" autoComplete="family-name" required pattern=".*\S.*" />
          </label>
        </div>
        <label>Email address
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label>{messageLabel}{adoption && <span> (optional)</span>}
          <textarea name="message" rows="4" required={!adoption}
            onChange={e => e.target.setCustomValidity(adoption || e.target.value.trim() ? "" : "Please enter a message.")}
            placeholder={adoption ? "Who would your new friend live with? Tell us about your family and other pets." : "How can we help?"} />
        </label>
        <button className="pill" type="submit">
          {adoption ? "Review inquiry" : "Review message"} <Icon icon={faArrowRight} />
        </button>
      </form>
      {review && (
        <>
          <dl>
            {adoption && <><dt>Pet</dt><dd>{animal?.name || review.pet}</dd></>}
            <dt>Name</dt><dd>{review.firstName} {review.lastName}</dd>
            <dt>Email address</dt><dd>{review.email}</dd>
            {review.message && <><dt>{messageLabel}</dt><dd>{review.message}</dd></>}
          </dl>
          <button className="pill" onClick={() => { setReview(null); heading.current.focus(); }}>
            <Icon icon={faPen} /> Edit details
          </button>
        </>
      )}
      <small>Demo only. You can review your details here, but nothing is sent.</small>
    </section>
  );
}
