export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p className="footer-logo">
          <span className="logo-mark" aria-hidden="true" />
          <span>Signal Nine</span>
        </p>
        <nav aria-label="Footer">
          <a href="#overview">The idea</a>
          <a href="#design">Design</a>
          <a href="#wild">In the wild</a>
          <a href="#specs">Specs</a>
          <a href="#order">Preorder</a>
        </nav>
      </div>
      <p className="legal">
        Sample project — Signal Nine is fictional hardware. A portfolio template by JayOd
        Studios. No orders, payments or emails are processed.
      </p>
    </footer>
  );
}
