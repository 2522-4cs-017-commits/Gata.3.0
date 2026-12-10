import SectionLabel from './common/SectionLabel.jsx';
import { INTERNSHIP_STEPS } from '../data/gataData.js';

export default function InternshipSection() {
  return (
    <section id="internship" className="internship-section">
      <div aria-hidden="true" className="watermark-03">03</div>
      <div className="container" style={{ position: 'relative' }}>
        <SectionLabel light>03 / Beyond the four days</SectionLabel>
        <div className="internship-grid">
          <h2 className="display-heading">
            Your potential.<br />A bigger opportunity.
          </h2>
          <div>
            <p style={{ fontSize: '1rem', lineHeight: '2rem' }}>
              Your GATA journey could lead to an internship at GU TECH. Participants who demonstrate outstanding
              performance may be considered for an opportunity to work under program mentors.
            </p>
            <p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>
              Selection is conditional and performance-based. Slots, evaluation criteria, duration and terms are
              awaiting organizer confirmation.
            </p>
          </div>
        </div>

        <div className="internship-steps">
          {INTERNSHIP_STEPS.map((step) => (
            <div key={step.num} className="step-item">
              <span className="step-num">{step.num}</span>
              <div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
