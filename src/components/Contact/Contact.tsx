import { profile } from "../../data/profile";
import "./Contact.css";

interface ContactProps {
  onLinkClick?: () => void;
}

export default function Contact({ onLinkClick }: ContactProps) {
  const { email, locationUrl, locationText, resume, otherSocial } = profile;
  const socials = [
    {
      label: "GitHub",
      url: profile.githubUrl,
      icon: (
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      ),
    },
    {
      label: "LinkedIn",
      url: profile.linkedinUrl,
      icon: (
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM9 18H6V9h3ZM7.5 7.8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18 18h-3v-4.6c0-1.1-.3-1.8-1.3-1.8-.8 0-1.3.5-1.5 1.1-.1.2-.1.5-.1.7V18h-3V9h3v1.3a3 3 0 0 1 2.7-1.5c1.9 0 3.2 1.2 3.2 3.8Z" />
      ),
    },
    {
      label: otherSocial?.label,
      url: otherSocial?.url,
      icon: (
        <path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      ),
    },
  ].filter(({ url }) => url && url !== "#");

  return (
    <nav className="contact" aria-label="Contact links">
      <ul className="contact__list" role="list">
        {email && (
          <li>
            <a href={`mailto:${email}`} onClick={onLinkClick}>
              {email}
            </a>
          </li>
        )}
        {locationUrl && locationText && (
          <li>
            <a
              href={locationUrl}
              target="_blank"
              rel="noreferrer"
              onClick={onLinkClick}
            >
              {locationText}
            </a>
          </li>
        )}
        <li>
          <a href={resume} download onClick={onLinkClick}>
            Download résumé
          </a>
        </li>
      </ul>
      {socials.length > 0 && (
        <ul className="contact__social-list" role="list">
          {socials.map(({ label, url, icon }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                onClick={onLinkClick}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
