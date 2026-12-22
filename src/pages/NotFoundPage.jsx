import { Link } from "react-router-dom";
import dog from "../assets/images/dog5.jpg";

export default function NotFoundPage() {
  return (
    <section className="wrap missing">
      <img src={dog} alt="" width="200" />
      <h1>404 — Ruff!</h1>
      <p>We sniffed everywhere but couldn’t find that page.</p>
      <Link className="pill" to="/">Back home</Link>
    </section>
  );
}
