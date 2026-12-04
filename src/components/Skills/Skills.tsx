import { skills } from "../../data/skills";
import "./Skills.css";

export function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-title">
      <div className="section">
        <h2 id="skills-title">Skills</h2>
        <ul className="skills__groups" role="list">
          {skills.map((group) => (
            <li key={group.category}>
              <h3>{group.category}</h3>
              <ul className="skills__tags" role="list">
                {group.items.map((item) => (
                  <li className="skills__tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
