import { site } from "../data/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} by {site.name}</p>
      <SocialLinks />
    </footer>
  );
}
