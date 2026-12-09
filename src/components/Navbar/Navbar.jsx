import { useEffect, useState } from "react";
import "./navbar.css";

import { HiBars3, HiXMark } from "react-icons/hi2";

const LINKS = [
  { id: "about", label: "About" },
  { id: "pricing", label: "Pricing" },
  { id: "menu", label: "Menu" },
  { id: "beer", label: "Beer" },
  { id: "bread", label: "Bread" },
  { id: "featured", label: "Featured" },
  { id: "contact", label: "Contact" },
];

// DOM order of the anchored sections ("reservati" is the CTA target, not a text link)
const SECTION_IDS = ["about", "pricing", "menu", "beer", "bread", "featured", "reservati", "contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // One passive scroll handler: solid bar after the top + which section is in view
  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`Navbar${scrolled || open ? " solid" : ""}`}>
      <div className="container">
        <a className="nav-logo" href="#hero" onClick={close} aria-label="Simple Table — home">
          Simple Table
        </a>

        <button
          type="button"
          className="links-bars"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>

        <nav id="primary-nav" className={open ? "active" : ""} aria-label="Primary">
          <ul>
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={close}
                  className={active === id ? "current" : ""}
                  aria-current={active === id ? "true" : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary nav-cta" href="#reservati" onClick={close}>
            Reserve a table
          </a>
        </nav>
      </div>
      <button
        type="button"
        className={`nav-backdrop${open ? " show" : ""}`}
        aria-hidden="true"
        tabIndex={-1}
        onClick={close}
      />
    </header>
  );
};

export default Navbar;
