import ArrowIcon from './common/ArrowIcon.jsx';
import SectionLabel from './common/SectionLabel.jsx';
import { MagnetizeButton } from '@/components/ui/magnetize-button';

export default function AboutSection() {
  return (
    <section id="about" className="section-light">
      <div className="container about-grid">
        <div>
          <SectionLabel>01 / The opportunity</SectionLabel>
          <h2 className="display-heading">
            Not just a workshop.<br />A starting point.
          </h2>
        </div>
        <div className="about-body">
          <p className="about-copy">
            The GU TECH AI Talent Accelerator and Internship Program brings students together for four days of
            structured, mentor-led technical learning. Explore practical technologies, strengthen your technical
            foundation, and demonstrate what you can do. This is more than attending workshops. It is a platform to
            learn, participate, and show your potential.
          </p>
          <div className="about-footer">
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Learn with purpose. Build your potential.</span>
            <MagnetizeButton
              href="#journey"
              aria-label="Explore the learning journey"
              className="circle-arrow rounded-full"
              particleCount={8}
              attractRadius={28}
              particleClassName="bg-[#8b181d]"
            >
              <ArrowIcon />
            </MagnetizeButton>
          </div>
        </div>
      </div>
    </section>
  );
}
