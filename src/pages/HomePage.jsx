import { Link } from "react-router-dom";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faPaw } from "@fortawesome/free-solid-svg-icons";
import art from "../assets/images/banner-graphic.jpg";
import { animals } from "../helpers/animals";
import AvailableAnimal from "../components/AvailableAnimal";

const featured = ["stitch", "oliver", "ralphie", "dug"]
  .map(slug => animals.find(animal => animal.slug === slug)).filter(Boolean);

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>Find your new<br /><span>best friend.
            <svg viewBox="0 0 400 24" aria-hidden="true">
              <path fill="#ffad52" d="M2 20Q130 -13 396 12Q400 16 395 17Q190 6 6 24Z" />
            </svg>
          </span></h1>
          <p>At Furever Friends Rescue, we help furry, feathered, and scaly friends find loving homes.</p>
          <div className="actions">
            <Link className="pill" to="/animals"><Icon icon={faPaw}/> Meet the animals</Link>
            <Link className="more" to="/about">Our story <Icon icon={faArrowRight}/></Link>
          </div>
        </div>
        <img src={art} alt="A dog, cat, parrot and tiny hamster together" />
      </section>
      <section className="featured">
        <svg className="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30 C290 -55 475 85 860 28 S1260 16 1440 30 V60 H0Z" fill="currentColor"/>
        </svg>
        <div className="wrap">
          <div className="sectionHeading">
            <h2>Meet our friends</h2>
            <Link className="more" to="/animals">View all animals <Icon icon={faArrowRight}/></Link>
          </div>
          <ul className="animals-grid">
            {featured.map(animal => <li key={animal.id}><AvailableAnimal animal={animal} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
