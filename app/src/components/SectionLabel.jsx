export default function SectionLabel({ children }) {
  return (
    <p className="section-label">
      <span className="label-ticks" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="label-text">{children}</span>
      <span className="label-rule" aria-hidden="true" />
    </p>
  );
}
