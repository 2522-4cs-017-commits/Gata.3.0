export default function SectionLabel({ light = false, children }) {
  return (
    <p className={light ? 'section-label light' : 'section-label'}>
      <span className="section-label-dot"></span>
      {children}
    </p>
  );
}
