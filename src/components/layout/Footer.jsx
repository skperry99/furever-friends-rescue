import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Furever Friends Rescue</p>
      <div className="footer-links">
        <Link to="/careers">Careers</Link>
        <Link to="/volunteer">Volunteer</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  );
}
