import ArrowIcon from './common/ArrowIcon.jsx';
import BrandMark from './common/BrandMark.jsx';
import { useAnchor } from '../lib/navigation.js';

export default function Footer() {
  const anchor = useAnchor();

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <BrandMark ariaLabel="Back to top" />
        <a
          href="https://www.gutech.edu.pk/"
          target="_blank"
          rel="noreferrer"
          style={{ display: 'inline-flex', minHeight: '2.75rem', alignItems: 'center', gap: '0.75rem', fontSize: '0.875rem' }}
        >
          GU TECH official website
          <ArrowIcon />
        </a>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} GATA 3.0 · GU TECH. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a
            href="https://www.facebook.com/gutech.official/"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
          >
            Facebook ↗
          </a>
          <a href={anchor('#register')}>Learn. Build. Stand out.</a>
        </div>
      </div>
    </footer>
  );
}
