import { useAnchor } from '../../lib/navigation.js';

export default function BrandMark({ ariaLabel }) {
  const anchor = useAnchor();

  return (
    <a href={anchor('#')} aria-label={ariaLabel} className="mark">
      <span className="mark-logo">
        GATA<span className="mark-badge">3.0</span>
        <span className="mark-bar"></span>
      </span>
      <span className="mark-sub">
        GU TECH AI Talent<br />Accelerator and Internship
      </span>
    </a>
  );
}
