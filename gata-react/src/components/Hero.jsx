import { useState } from 'react';
import ArrowIcon from './common/ArrowIcon.jsx';
import { MagnetizeButton } from '@/components/ui/magnetize-button';

const HERO_ALT = 'Architectural line drawing of the GU TECH building';

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="hero">
      <div className="hero-media">
        {imgFailed ? (
          <svg id="hero-fallback" viewBox="0 0 300 400" role="img" aria-label={HERO_ALT} className="hero-fallback-svg">
            <path
              d="M40 350V90L150 20l110 70v260L150 390ZM150 20v370M40 90l110 65 110-65M40 180l110 65 110-65M40 270l110 65 110-65"
              fill="none"
              stroke="currentColor"
            />
          </svg>
        ) : (
          <img
            id="hero-img"
            src="/hero-building.png"
            alt={HERO_ALT}
            className="hero-img"
            onError={() => setImgFailed(true)}
          />
        )}
        <div className="hero-tint"></div>
        <div className="hero-grad-x"></div>
        <div className="hero-grad-y"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-dot"></span>
          An initiative by GU TECH
          <span className="edition-badge">Edition 03</span>
        </div>

        <div className="hero-text-col">
          <h1 className="hero-title">
            GU TECH presents<br />GATA 3.0
          </h1>
          <h2 className="hero-subtitle">GU TECH AI Talent Accelerator &amp; Internship Program</h2>
          <p className="hero-tagline">Learn. Experiment. Build. Showcase.</p>
          <p className="hero-desc">
            Four days of hands-on technology workshops. One final showcase. Demonstrate your skills, explore emerging
            technologies, and take the next step towards an internship.
          </p>
          <p className="hero-meta">
            <strong>December 21–24 &amp; December 26, 2026</strong>
            <br />
            GU TECH Campus, Korangi, Karachi
          </p>
          <div className="hero-buttons">
            <MagnetizeButton
              href="#register"
              className="btn btn-maroon"
              particleCount={14}
              attractRadius={50}
              particleClassName="bg-[#ff8a8e]"
            >
              Register now
              <ArrowIcon />
            </MagnetizeButton>
            <MagnetizeButton
              href="#journey"
              className="btn btn-outline"
              particleCount={14}
              attractRadius={50}
              particleClassName="bg-white/75"
            >
              Explore the program <span aria-hidden="true">↓</span>
            </MagnetizeButton>
          </div>
          <p className="hero-note">
            <span className="hero-note-dot"></span>
            Internship opportunity for top performers. Not guaranteed.
          </p>
        </div>
      </div>

      <div className="hero-corner">
        <p className="hero-corner-title">BUILT FOR WHAT’S NEXT.</p>
        <p className="hero-corner-sub">GU TECH · GATA 3.0</p>
      </div>
    </section>
  );
}
