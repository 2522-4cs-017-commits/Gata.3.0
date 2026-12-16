import SectionLabel from './common/SectionLabel.jsx';
import { WORKSHOPS, BOOTCAMP_ROW } from '../data/gataData.js';

export default function TimetableSection() {
  return (
    <section id="timeline" className="container timeline-section">
      <SectionLabel light>04 / Official schedule</SectionLabel>
      <h2 id="timetable-title" className="display-heading">Workshop timetable</h2>
      <p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
        December 21–24, 2026 · GU TECH Campus, Korangi, Karachi
      </p>
      <p className="scroll-hint">Scroll the table sideways to see all columns.</p>

      <div role="region" aria-labelledby="timetable-title" tabIndex={0} className="table-wrap">
        <table className="timetable">
          <caption className="sr-only">GATA 3.0 official workshop schedule, December 21–24, 2026</caption>
          <thead>
            <tr>
              <th scope="col">Day &amp; Date</th>
              <th scope="col">Time</th>
              <th scope="col">Venue</th>
              <th scope="col">Workshop / Track Title</th>
              <th scope="col">Speaker</th>
              <th scope="col">Key focus</th>
            </tr>
          </thead>
          <tbody>
            {WORKSHOPS.map((w) => (
              <tr key={w.num}>
                <th scope="row" className="nowrap">{w.date}</th>
                <td className="nowrap">{w.time}</td>
                <td>{w.venue}</td>
                <td>
                  <strong>{w.title}</strong>
                  <br />
                  {w.track}
                </td>
                <td>{w.speaker}</td>
                <td>{w.focus}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="nowrap">{BOOTCAMP_ROW.date}</th>
              <td className="nowrap">{BOOTCAMP_ROW.time}</td>
              <td>{BOOTCAMP_ROW.venue}</td>
              <td>
                <strong>{BOOTCAMP_ROW.title}</strong>
              </td>
              <td aria-label="Not applicable">—</td>
              <td aria-label="Not applicable">—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
