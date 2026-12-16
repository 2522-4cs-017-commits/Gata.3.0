import ArrowIcon from './common/ArrowIcon.jsx';
import SectionLabel from './common/SectionLabel.jsx';
import { WORKSHOPS, TIMETABLE } from '../data/gataData.js';

export default function WorkshopsSection() {
  return (
    <section id="journey" className="container journey-section">
      <div className="journey-head">
        <div>
          <SectionLabel light>02 / Your learning journey</SectionLabel>
          <h2 className="display-heading">
            Four days.<br />Four workshops.
          </h2>
        </div>
        <p className="journey-sub">
          Explore emerging technologies, experiment with new tools, build practical projects, and showcase your work.
        </p>
      </div>

      <div className="workshops-grid">
        {WORKSHOPS.map((w, i) => (
          <article key={w.num} className="workshop-card">
            <div className="workshop-top">
              <span className="workshop-num">{w.num}</span>
              <ArrowIcon />
            </div>
            <p className="workshop-date">{w.date}</p>
            <h3 className="workshop-title">{w.title}</h3>
            <p className="workshop-track">{w.track}</p>
            <p className="workshop-focus">{w.focus}</p>
            <p className="workshop-time">{TIMETABLE[i].time}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
