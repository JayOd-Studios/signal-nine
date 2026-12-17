"use client";

const links = [
  ["overview", "The idea"],
  ["design", "Design"],
  ["wild", "In the wild"],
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
          <span className="logo-mark" aria-hidden="true" />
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
              aria-current={activeSection === id ? "true" : undefined}
              onClick={onCloseMenu}
            >
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-cta" href="#order" onClick={onCloseMenu}>
          Preorder — $180
        </a>

        <button
          ref={menuBtnRef}
          className="menu-btn"
          id="menuBtn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="siteNav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={onToggleMenu}
        >
          <span className="bars" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
