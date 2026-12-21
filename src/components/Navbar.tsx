import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navItems, site } from "../data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          {site.name}
        </NavLink>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span />
          <span />
          <span />
        </button>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
          {navItems.map((item) => {
            const selected = (item.match as readonly string[]).includes(pathname);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={selected ? "nav-link is-active" : "nav-link"}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
