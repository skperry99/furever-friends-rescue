import { useState } from "react";
import AvailableAnimal from "../components/AvailableAnimal";
import { animals } from "../helpers/animals";

export default function AnimalsPage({ title = "Available Animals" }) {
  const [filter, setFilter] = useState("all");
  const matches = animals.filter(animal => filter === "all" || animal.type === filter);
  return (
    <section className="animalsLayout wrap">
      <h1>{title}</h1>
      <div className="filters">
        {Object.entries({all:"All", dog:"Dogs", cat:"Cats", other:"Other pets"}).map(([type, label]) =>
          <button key={type} aria-pressed={filter === type} onClick={() => setFilter(type)}>{label}</button>
        )}
      </div>
      <ul className="animals-grid" aria-label="Available animals" aria-live="polite">
        {matches.map(animal => <li key={animal.id}><AvailableAnimal animal={animal} /></li>)}
        {!matches.length && <li>No animals available at the moment.</li>}
      </ul>
    </section>
  );
}
