import shelter from "../assets/images/shelter.jpg";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faClock, faPhone } from "@fortawesome/free-solid-svg-icons";
import Form from "../components/Form";

export default function ContactPage() {
  return (
    <section className="wrap spread">
      <div className="contact">
        <h1>Get in <em>touch</em></h1>
        <p>Have a question about adoption, volunteering, or visiting the shelter? We’d love to hear from you.</p>
        <img src={shelter} alt="Illustration of the rescue shelter" />
        <address>
          <Icon icon={faLocationDot} /><div><strong>Visit us</strong>999 Doggone-It Street<br />Anytown, NE 90210</div>
          <Icon icon={faPhone} /><div><strong>Call us</strong><a href="tel:5558675309">555-867-5309</a></div>
          <Icon icon={faClock} /><div><strong>Shelter hours</strong>Mon–Fri · Noon–6 p.m.<br />Sat · 10 a.m.–5 p.m.<br />Sun · Noon–4 p.m.</div>
        </address>
      </div>
      <Form />
    </section>
  );
}
