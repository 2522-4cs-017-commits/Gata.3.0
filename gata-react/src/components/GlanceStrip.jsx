import { GLANCE } from '../data/gataData.js';

export default function GlanceStrip() {
  return (
    <section aria-label="Program at a glance" className="glance-strip">
      <div className="container glance-grid">
        {GLANCE.map((item) => (
          <div key={item.num} className="glance-item">
            <span className="glance-num">{item.num}</span>
            <div>
              <p className="glance-val">{item.val}</p>
              <p className="glance-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
