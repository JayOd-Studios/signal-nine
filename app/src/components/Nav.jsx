"use client";

import { Button } from "@/components/ui/button";

const links = [
  ["overview", "Overview"],
  ["features", "Design"],
  ["specs", "Specs"],
  ["order", "Preorder"]
];

export default function Nav({
  scrolled,
  menuOpen,
  activeSection,
  onToggleMenu,
  onCloseMenu,
  menuBtnRef,
  navRef
}) {
  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`} id="nav">
      <div className="nav-row">
        <a className="logo" href="#top" aria-label="Signal Nine home" onClick={onCloseMenu}>
          <span className="logo-dot" aria-hidden="true"></span>
          <span>Signal Nine</span>
        </a>

        <nav
          ref={navRef}
          id="siteNav"
          aria-label="Product"
          className={menuOpen ? "is-open" : ""}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "is-active" : ""}
              onClick={onCloseMenu}
            >
              {label}
            </a>
          ))}
        </nav>

        <Button
          asChild
          variant="outline"
          className="pill h-auto rounded-full bg-transparent shadow-none focus-visible:ring-0"
        >
          <a href="#order" onClick={onCloseMenu}>Preorder — $180</a>
        </Button>

        <Button
          ref={menuBtnRef}
          variant="ghost"
          size="icon"
          className="menu-btn h-auto w-auto rounded-full bg-transparent shadow-none focus-visible:ring-0"
          id="menuBtn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="siteNav"
          onClick={onToggleMenu}
        >
          <span className="bars" aria-hidden="true"></span>
          <span className="sr">{menuOpen ? "Close menu" : "Open menu"}</span>
        </Button>
      </div>
    </header>
  );
}
