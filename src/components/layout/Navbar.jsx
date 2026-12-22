import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faPaw, faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

const links = [["/", "Home"], ["/animals", "Adopt"], ["/about", "About Us"], ["/stories", "Stories"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="wrap navbar" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
        <Icon icon={faPaw} />
        <span>Furever Friends<small>Rescue</small></span>
      </NavLink>
      <button className="navToggle" aria-label="Toggle navigation" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        <Icon icon={open ? faXmark : faBars} />
      </button>
      <div id="navigation" className={open ? "open" : ""}>
        {links.map(([path, label]) => (
          <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
      </div>
      <NavLink className="pill" to="/volunteer" onClick={() => setOpen(false)}>
        <Icon icon={faHeart} /> Volunteer
      </NavLink>
    </nav>
  );
}
