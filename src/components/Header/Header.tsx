import { useRef, useState } from "react";
import { profile } from "../../data/profile";
import Contact from "../Contact/Contact";
import "./Header.css";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    if (isOpen) {
      setIsOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <div className="header__inner">
        <a className="header__brand" href="#home" onClick={closeMenu}>
          {profile.name}
        </a>
        <button
          ref={toggle}
          className="header__toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="header-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={isOpen ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
        <div id="header-nav" className="header__panel" data-open={isOpen}>
          <nav className="header__nav" aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
            <a href="#skills" onClick={closeMenu}>
              Skills
            </a>
            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
          <div className="header__contact">
            <Contact onLinkClick={closeMenu} />
          </div>
        </div>
      </div>
    </header>
  );
}
