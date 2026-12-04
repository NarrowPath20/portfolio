import Contact from "../Contact/Contact";
import "./Footer.css";

export function Footer() {
  return (
    <footer id="contact" className="footer" aria-labelledby="contact-title">
      <div className="section">
        <h2 id="contact-title">Contact</h2>
        <p>Have a project in mind? I’d like to hear about it.</p>
        <Contact />
      </div>
    </footer>
  );
}
