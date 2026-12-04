import { profile } from "../../data/profile";
import "./Hero.css";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="hero__inner">
        <p className="hero__greeting">{profile.greeting}</p>
        <h1 id="hero-name">{profile.name}</h1>
        <p className="hero__title">{profile.title}</p>
        <p className="hero__blurb">{profile.blurb}</p>
        <div className="hero__actions">
          <a className="hero__link hero__link--primary" href="#projects">
            {profile.projectsLabel}
          </a>
          <a className="hero__link hero__link--secondary" href="#contact">
            {profile.contactLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
