import { useEffect } from 'react';
import SectionLabel from './common/SectionLabel.jsx';
import AttendingCard from './AttendingCard.jsx';

// Standalone poster generator at /poster — anyone can make their
// "I'm attending" card without registering first.
export default function PosterPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Create your attending poster — GATA 3.0';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <section id="poster" className="container register-section">
      <div>
        <SectionLabel light>GATA 3.0 · Edition 03</SectionLabel>
        <h1 className="register-heading">Create your attending poster.</h1>
        <p style={{ marginTop: '2rem', maxWidth: '20rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
          Add your name and photo, then share your GATA 3.0 journey. Your photo stays on your device. No account or
          sign-up needed.
        </p>
        <div className="register-meta">
          <p>December 21–24, 2026</p>
          <p style={{ marginTop: '0.75rem' }}>GU TECH Campus, Korangi, Karachi</p>
          <p style={{ marginTop: '0.75rem', fontWeight: 600 }}>Learn. Build. Stand out.</p>
        </div>
      </div>
      <div style={{ minWidth: 0 }}>
        <AttendingCard />
      </div>
    </section>
  );
}
