import SectionLabel from './common/SectionLabel.jsx';
import { TIMETABLE } from '../data/gataData.js';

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
              <th scope="col">Day &amp; date</th>
              <th scope="col">Time</th>
              <th scope="col">Venue</th>
              <th scope="col">Workshop / track title</th>
            </tr>
          </thead>
          <tbody>
            {TIMETABLE.map((row) => (
              <tr key={row.date}>
                <th scope="row" className="nowrap">{row.date}</th>
                <td className="nowrap">{row.time}</td>
                <td>
                  {row.venue.map((v, i) => (
                    <span key={v}>
                      {i > 0 && <br />}
                      {v}
                    </span>
                  ))}
                </td>
                <td>
                  <strong>{row.name}</strong>
                  <br />
                  {row.track}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
