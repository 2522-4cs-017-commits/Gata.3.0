import ArrowIcon from './common/ArrowIcon.jsx';
import SectionLabel from './common/SectionLabel.jsx';
import { FAQS } from '../data/gataData.js';

export default function FaqsSection() {
  return (
    <section id="faqs" className="section-light">
      <div className="container faqs-grid">
        <div>
          <SectionLabel>06 / Good to know</SectionLabel>
          <h2 className="display-heading">
            Big questions.<br />Clear answers.
          </h2>
          <a href="https://www.gutech.edu.pk/" target="_blank" rel="noreferrer" className="faq-link">
            Visit GU TECH
            <ArrowIcon />
          </a>
        </div>

        <div>
          {FAQS.map((faq) => (
            <details key={faq.q} className="faq-item">
              <summary>
                {faq.q}
                <span className="faq-plus" aria-hidden="true">+</span>
              </summary>
              <p className="faq-answer">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
