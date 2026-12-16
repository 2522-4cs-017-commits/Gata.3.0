import { useState } from 'react';
import ArrowIcon from './common/ArrowIcon.jsx';
import BrandMark from './common/BrandMark.jsx';
import { MagnetizeButton } from '@/components/ui/magnetize-button';
import { NAV_LINKS } from '../data/gataData.js';
import { useAnchor } from '../lib/navigation.js';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const anchor = useAnchor();

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark ariaLabel="GATA 3.0 home" />

        <nav aria-label="Main navigation" className="main-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={anchor(link.href)}>{link.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <MagnetizeButton
            href={anchor('#register')}
            className="header-cta"
            particleCount={10}
            attractRadius={36}
            particleClassName="bg-[#ff8a8e]"
          >
            Register now
            <ArrowIcon />
          </MagnetizeButton>
          <MagnetizeButton
            type="button"
            id="menu-toggle"
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
            particleCount={6}
            attractRadius={26}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? '×' : '☰'}
          </MagnetizeButton>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Mobile navigation" className={isMenuOpen ? 'mobile-nav open' : 'mobile-nav'}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={anchor(link.href)} onClick={() => setIsMenuOpen(false)}>{link.label}</a>
        ))}
      </nav>
    </header>
  );
}
