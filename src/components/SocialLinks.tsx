import { site } from "../data/site";

export function SocialLinks() {
  return (
    <div className="social-links">
      {site.social.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={item.icon} alt={item.name} />
        </a>
      ))}
    </div>
  );
}
