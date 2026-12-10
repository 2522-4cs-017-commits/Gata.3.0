import SectionLabel from './common/SectionLabel.jsx';
import { WORKSHOPS, TIMETABLE_TIME } from '../data/gataData.js';

export default function TimetableSection() {
  return (
    <section id="timeline" className="container timeline-section">
      <SectionLabel light>04 / Official schedule</SectionLabel>
      <h2 id="timetable-title" className="display-heading">Workshop timetable</h2>
      <p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
        December 21–24 &amp; December 26, 2026 · GU TECH Campus, Korangi, Karachi
      </p>
      <p className="scroll-hint">Scroll the table sideways to see all columns.</p>

      <div role="region" aria-labelledby="timetable-title" tabIndex={0} className="table-wrap">
        <table className="timetable">
          <caption className="sr-only">GATA 3.0 official workshop schedule, December 2026</caption>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Time</th>
              <th scope="col">Workshop track</th>
              <th scope="col">Speaker</th>
              <th scope="col">Key focus</th>
            </tr>
          </thead>
          <tbody>
            {WORKSHOPS.map((w) => (
              <tr key={w.num}>
                <th scope="row" className="nowrap">{w.date}</th>
                <td className="nowrap">{TIMETABLE_TIME}</td>
                <td>
                  <strong>{w.title}</strong>
                  <br />
                  {w.track}
                </td>
                <td>{w.speaker}</td>
                <td>{w.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: '1.25rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
        Friday, December 25 is reserved for project preparation. Room details will be shared with registered
        participants before the program.
      </p>
    </section>
  );
}
