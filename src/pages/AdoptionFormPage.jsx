import { Link, useParams } from "react-router-dom";
import { getAnimalBySlug } from "../helpers/animals";
import Form from "../components/Form";
import friends from "../assets/images/banner-graphic.jpg";

export default function AdoptionFormPage() {
  const { animalName } = useParams();
  const pet = animalName && getAnimalBySlug(animalName);
  return (
    <section className="wrap spread">
      <div className="profile">
        <Link className="more" to="/animals">← All animals</Link>
        <h1>{pet ? <>Adopt <em>{pet.name}</em></> : "Find a friend"}</h1>
        <div className="portrait">
          <img src={pet?.image || friends} alt={pet?.name || ""} />
        </div>
        <p>{pet?.blurb || (animalName ? "We couldn’t find that pet. Choose another friend from the list." : "Have someone in mind? Choose a pet and tell us a little about yourself.")}</p>
      </div>
      <Form key={animalName} adoption animal={pet} />
    </section>
  );
}
