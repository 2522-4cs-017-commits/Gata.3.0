import { useState } from 'react';
import ArrowIcon from './common/ArrowIcon.jsx';
import SectionLabel from './common/SectionLabel.jsx';
import AttendingCard from './AttendingCard.jsx';
import { MagnetizeButton } from '@/components/ui/magnetize-button';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Google Apps Script web app that appends registrations to the Google Sheet.
// This URL is public by design (it is visible in the built site either way);
// set VITE_SHEET_ENDPOINT to override it, e.g. to point at a test sheet.
const DEFAULT_SHEET_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwF6LaP3vUTdzKrTIH0twMZdbSe_Jg-LdnINawcNZusaYsXfobX8hpij69nVHcNajeO/exec';
const SHEET_ENDPOINT = import.meta.env.VITE_SHEET_ENDPOINT || DEFAULT_SHEET_ENDPOINT;

export default function RegisterSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [registeredName, setRegisteredName] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    setFormError('');

    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get('fullName') || '').trim().slice(0, 120);
    const email = String(formData.get('email') || '').trim().slice(0, 254);
    const phone = String(formData.get('phone') || '').trim().slice(0, 30);
    const website = String(formData.get('website') || '').trim();
    const availability = formData.get('availability') === 'on';
    const consent = formData.get('consent') === 'on';

    if (!fullName || !phone) {
      setFormError('Please enter your full name and Phone / WhatsApp number.');
      return;
    }
    if (email && !EMAIL_RE.test(email)) {
      setFormError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (!availability || !consent) {
      setFormError('Please confirm your availability and consent.');
      return;
    }
    if (website) {
      setFormError('Unable to submit this form.');
      return;
    }

    if (SHEET_ENDPOINT) {
      setSubmitting(true);
      try {
        // text/plain keeps this a "simple" request, so no CORS preflight is
        // needed (Apps Script web apps do not answer OPTIONS requests).
        const res = await fetch(SHEET_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            fullName,
            phone,
            email,
            institution: String(formData.get('institution') || '').trim(),
            degree: String(formData.get('degree') || '').trim(),
            background: String(formData.get('background') || '').trim(),
            referralSource: String(formData.get('referralSource') || '').trim(),
            website,
            availability,
            consent,
          }),
        });
        const result = await res.json();
        if (!result.ok) throw new Error(result.error || 'Submission failed');
      } catch {
        setFormError('We could not submit your registration. Please check your connection and try again.');
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
    } else {
      console.warn('VITE_SHEET_ENDPOINT is not set: registration was NOT saved anywhere.');
    }

    setRegisteredName(fullName);
    setSubmitted(true);
  }

  return (
    <section id="register" className="container register-section">
      <div>
        <SectionLabel light>07 / Registration</SectionLabel>
        <h2 className="register-heading">Ready to be part of GATA 3.0?</h2>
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
        {!submitted ? (
          <form id="reg-form" className="reg-form" noValidate onSubmit={handleSubmit}>
            <label className="field-label">
              Full name *
              <input name="fullName" type="text" required maxLength={120} className="field-input" />
            </label>
            <label className="field-label">
              Email address (optional)
              <input name="email" type="email" maxLength={160} className="field-input" />
            </label>
            <label className="field-label">
              Phone / WhatsApp *
              <input name="phone" type="tel" required maxLength={30} className="field-input" />
            </label>
            <label className="field-label">
              University / institution
              <input name="institution" type="text" maxLength={160} className="field-input" />
            </label>
            <label className="field-label sm-span-2">
              Program / degree &amp; semester
              <input name="degree" type="text" maxLength={160} className="field-input" />
            </label>
            <label className="field-label sm-span-2">
              Relevant technical background (optional)
              <textarea name="background" maxLength={1500} rows={2} className="field-textarea" />
            </label>
            <label className="field-label sm-span-2">
              How did you get to know about GATA 3.0?
              <textarea name="referralSource" maxLength={1500} rows={2} className="field-textarea" />
            </label>
            <label className="hidden" aria-hidden="true">
              Leave blank
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="check-label sm-span-2">
              <input name="availability" type="checkbox" required />
              <span>I can attend all four program days (December 21–24) as per the timetable.</span>
            </label>
            <label className="check-label sm-span-2">
              <input name="consent" type="checkbox" required />
              <span>
                I consent to my details being stored securely in the program registration system and accessed by
                authorized organizers for GATA-related communication.
              </span>
            </label>
            {formError && (
              <p id="form-error" role="alert" className="alert-box sm-span-2">
                {formError}
              </p>
            )}
            <MagnetizeButton
              type="submit"
              id="submit-btn"
              className="btn btn-maroon sm-span-2"
              style={{ width: '100%' }}
              disabled={submitting}
              particleCount={14}
              attractRadius={50}
              particleClassName="bg-[#ff8a8e]"
            >
              {submitting ? 'Submitting…' : 'Register your interest'}
              <ArrowIcon />
            </MagnetizeButton>
            <p className="sm-span-2" style={{ fontSize: '0.75rem', lineHeight: '1.25rem' }}>
              Your response is stored privately for organizers. No automatic admission or internship is promised.
            </p>
          </form>
        ) : (
          <div id="reg-success">
            <div role="status" className="success-box">
              <span style={{ fontSize: '1.875rem' }}>✓</span>
              <h3
                style={{
                  marginTop: '1rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.25rem',
                  textTransform: 'uppercase',
                  lineHeight: 1.1,
                }}
              >
                You’ve taken the first step.
              </h3>
              <p style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.75rem' }}>
                Your interest in GATA 3.0 has been recorded. This is not a confirmed place;
                final eligibility and program details are awaiting announcement.
              </p>
            </div>
            <AttendingCard initialName={registeredName} />
          </div>
        )}
      </div>
    </section>
  );
}
