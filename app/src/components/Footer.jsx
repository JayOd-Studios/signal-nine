import Reveal from "./Reveal.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <Reveal as="div" className="footer-top" index={0}>
        <p className="footer-logo">
          <span className="logo-dot" aria-hidden="true"></span> Signal Nine
        </p>
        <nav aria-label="Footer">
          <a href="#overview">Overview</a>
          <a href="#features">Design</a>
          <a href="#specs">Specs</a>
          <a href="#order">Preorder</a>
        </nav>
      </Reveal>
      <Reveal as="p" className="legal" index={1}>
        Sample project — Signal Nine is fictional hardware. A portfolio template by JayOd Studios. No orders, payments or emails are processed.
      </Reveal>
    </footer>
  );
}
