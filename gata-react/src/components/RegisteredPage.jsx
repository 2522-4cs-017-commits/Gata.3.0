import { useEffect } from 'react';
import SectionLabel from './common/SectionLabel.jsx';
import AttendingCard from './AttendingCard.jsx';
import { loadRegistration } from '../lib/registration.js';

// Shown at /registered: right after a successful registration, and also
// reachable directly by link. The "interest recorded" message only appears for
// someone who actually registered in this browser tab.
export default function RegisteredPage() {
  const name = loadRegistration();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = name
      ? 'Registration received — GATA 3.0'
      : 'Share your “I’m attending” card — GATA 3.0';

    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);

    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, [name]);

  return (
    <section id="registered" className="container register-section">
      <div>
        <SectionLabel light>07 / Registration</SectionLabel>
        <h1 className="register-heading">Ready to be part of GATA 3.0?</h1>
        <p style={{ marginTop: '2rem', maxWidth: '20rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
          Explore technology, build practical skills, learn from mentors, and showcase your potential. Submitting the
          form does not confirm admission.
        </p>
        <div className="register-meta">
          <p>December 21–24, 2026</p>
          <p style={{ marginTop: '0.75rem' }}>GU TECH Campus, Korangi, Karachi</p>
        </div>
      </div>

      <div style={{ minWidth: 0 }}>
        <div id="reg-success">
          {name ? (
            <div role="status" className="success-box">
              <span style={{ fontSize: '1.875rem' }}>✓</span>
              <h2
                style={{
                  marginTop: '1rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.25rem',
                  textTransform: 'uppercase',
                  lineHeight: 1.1,
                }}
              >
                You’ve taken the first step.
              </h2>
              <p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
                Your interest in GATA 3.0 has been recorded. This is not a confirmed place; final eligibility and
                program details are awaiting announcement.
              </p>
            </div>
          ) : (
            <p style={{ fontSize: '0.875rem', lineHeight: '1.75rem' }}>
              Haven’t registered yet?{' '}
              <a href="/#register" style={{ textDecoration: 'underline', textUnderlineOffset: '4px', fontWeight: 600 }}>
                Register your interest
              </a>
              .
            </p>
          )}
          <AttendingCard initialName={name} />
        </div>
      </div>
    </section>
  );
}
