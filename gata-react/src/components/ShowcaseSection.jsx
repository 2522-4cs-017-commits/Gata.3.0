import SectionLabel from './common/SectionLabel.jsx';
import { DEMO_AGENDA } from '../data/gataData.js';

export default function ShowcaseSection() {
  return (
    <section id="showcase" className="showcase-section">
      <div className="container showcase-grid">
        <div>
          <SectionLabel light>GATA Demo Day · December 26</SectionLabel>
          <h2 className="display-heading">Turn what you learn into something real.</h2>
          <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
            Present your final project to mentors and evaluators, receive feedback, and demonstrate your creativity,
            technical understanding, problem-solving, and individual contribution.
          </p>
        </div>

        <table className="agenda-table">
          <caption>Saturday showcase agenda</caption>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">Activity</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_AGENDA.map((row) => (
              <tr key={row.time}>
                <th scope="row">{row.time}</th>
                <td>{row.activity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
