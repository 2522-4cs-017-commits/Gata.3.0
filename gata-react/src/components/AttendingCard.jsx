import { useRef, useState } from 'react';
import { AVATAR_OPTIONS, CAPTION_TEXT } from '../data/gataData.js';
import { MagnetizeButton } from '@/components/ui/magnetize-button';

export function computeNameLines(name) {
  const words = (name.trim() || 'YOUR NAME').toUpperCase().split(/\s+/);
  const lines = [''];
  words.forEach((word) => {
    const last = lines.length - 1;
    if ((lines[last] + ' ' + word).trim().length > 20 && lines[last]) {
      lines.push(word);
    } else {
      lines[last] = (lines[last] + ' ' + word).trim();
    }
  });
  return lines.slice(0, 3).map((line) => (line.length > 23 ? `${line.slice(0, 22)}…` : line));
}

export function computeInitials(name) {
  return (name.trim() || 'G A')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || '')
    .join('')
    .toUpperCase();
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export default function AttendingCard({ initialName = '' }) {
  const [cardName, setCardName] = useState(initialName);
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [photo, setPhoto] = useState(null); // { src, w, h } — downscaled, aspect ratio kept
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(50);
  const [panY, setPanY] = useState(50);
  const [dragging, setDragging] = useState(false);
  const photoDataUrl = photo ? photo.src : '';
  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [cardNotice, setCardNotice] = useState('');

  const svgRef = useRef(null);
  const photoInputRef = useRef(null);
  const captionRef = useRef(null);
  const captionDetailsRef = useRef(null);
  const busyRef = useRef(false);

  const nameLines = computeNameLines(cardName);
  const initials = computeInitials(cardName);

  // Place the photo inside the 348px circle box: cover-fit, then zoom and pan.
  const photoBox = (() => {
    const SIZE = 348;
    if (!photo) return { x: 629, y: 304, w: SIZE, h: SIZE };
    const scale = (SIZE / Math.min(photo.w, photo.h)) * zoom;
    const w = photo.w * scale;
    const h = photo.h * scale;
    return { x: 629 - (w - SIZE) * (panX / 100), y: 304 - (h - SIZE) * (panY / 100), w, h };
  })();

  function setBusyState(value) {
    busyRef.current = value;
    setBusy(value);
  }

  function chooseAvatar(idx) {
    setAvatarIndex(idx);
    setPhoto(null);
    setCardNotice('');
  }

  function resetPhotoFraming() {
    setZoom(1);
    setPanX(50);
    setPanY(50);
  }

  function handlePhotoChange(event) {
    const input = event.target;
    const file = input.files && input.files[0];
    input.value = '';
    return loadPhotoFile(file);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    return loadPhotoFile(event.dataTransfer.files && event.dataTransfer.files[0]);
  }

  async function loadPhotoFile(file) {
    if (!file || busyRef.current) return;
    setCardNotice('');
    if (!ALLOWED_TYPES.includes(file.type) || file.size > MAX_PHOTO_BYTES) {
      setCardNotice('Choose a JPG, PNG or WebP image smaller than 5 MB.');
      return;
    }
    setBusyState(true);
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const shrink = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * shrink));
      const h = Math.max(1, Math.round(img.naturalHeight * shrink));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.fillStyle = '#323232';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      setPhoto({ src: canvas.toDataURL('image/jpeg', 0.9), w, h });
      resetPhotoFraming();
    } catch {
      setCardNotice('That image could not be opened. Please try another photo.');
    } finally {
      URL.revokeObjectURL(url);
      setBusyState(false);
    }
  }

  async function handleDownloadCard() {
    if (busyRef.current || !svgRef.current) return;
    setBusyState(true);
    setExporting(true);
    setCardNotice('');
    let url = '';
    try {
      const xml = new XMLSerializer().serializeToString(svgRef.current);
      url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.drawImage(img, 0, 0, 1080, 1080);
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((result) => (result ? resolve(result) : reject(new Error('Export failed'))), 'image/png');
      });
      const downloadURL = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadURL;
      const cleanName = (cardName.trim() || 'attending').replace(/[^a-z0-9]+/gi, '-').slice(0, 64);
      link.download = 'GATA-3.0-' + cleanName + '.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(downloadURL), 60000);
      setCardNotice('Your PNG is ready. Attach it to your post and tag the official GU TECH page.');
    } catch {
      setCardNotice('The card could not be downloaded. Please try again in a current browser.');
    } finally {
      if (url) URL.revokeObjectURL(url);
      setBusyState(false);
      setExporting(false);
    }
  }

  async function handleCopyCaption() {
    try {
      await navigator.clipboard.writeText(CAPTION_TEXT);
      setCardNotice('Caption copied. Select the official GU TECH page when adding your tag.');
    } catch {
      setCardNotice('Clipboard access is unavailable. Select and copy the caption below.');
      if (captionDetailsRef.current) captionDetailsRef.current.open = true;
      captionRef.current?.focus();
    }
  }

  return (
    <section aria-labelledby="attending-heading" className="attending-wrap">
      <p style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.18em' }}>
        Make it yours
      </p>
      <h3
        id="attending-heading"
        style={{ marginTop: '0.75rem', fontFamily: 'var(--font-display)', fontSize: '2.25rem', textTransform: 'uppercase' }}
      >
        Your next chapter. Share it.
      </h3>
      <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>
        Personalize your “I’m attending” card, then share it on LinkedIn or any social platform. Tag the official{' '}
        <strong>GU TECH</strong> page so the community can find you.
      </p>

      <div
        className="card-preview-box"
        style={dragging ? { outline: '2px dashed #ffffff', outlineOffset: '-6px' } : undefined}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <svg
          ref={svgRef}
          id="attending-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1080 1080"
          width="1080"
          height="1080"
          role="img"
          aria-label={`GATA 3.0 I'm attending card for ${cardName || 'you'}. Venue GU TECH, Karachi. Registered interest, subject to confirmation.`}
        >
          <defs>
            <clipPath id="portrait-clip">
              <circle cx="803" cy="478" r="174" />
            </clipPath>
          </defs>
          <rect width="1080" height="1080" fill="#191919" />
          <rect x="44" y="44" width="992" height="992" fill="none" stroke="#323232" strokeWidth="2" />
          <rect x="74" y="78" width="10" height="72" fill="#8b181d" />
          <g fontFamily="Arial, Helvetica, sans-serif" fill="#FFFFFF">
            <text x="104" y="134" fontSize="64" fontWeight="900" letterSpacing="-4">GATA</text>
            <rect x="288" y="83" width="122" height="62" fill="#8b181d" />
            <text x="302" y="130" fontSize="47" fontWeight="700" letterSpacing="-2">3.0</text>
            <text x="1005" y="117" textAnchor="end" fontSize="24" letterSpacing="4">EDITION 03</text>
            <path d="M74 188H1006" stroke="#323232" strokeWidth="2" />
            <text x="74" y="279" fontSize="25" letterSpacing="5">THE NEXT CHAPTER STARTS HERE.</text>
            <text x="68" y="412" fontSize="100" fontWeight="900" letterSpacing="-6">I’M</text>
            <text x="68" y="512" fontSize="82" fontWeight="900" letterSpacing="-4">ATTENDING.</text>
            <rect x="74" y="546" width="150" height="9" fill="#8b181d" />
            {/* Photo circle sits in its own group, nudged right so it never touches the headline. */}
            <g id="svg-portrait" transform="translate(12 0)">
            <circle cx="803" cy="478" r="186" fill="none" stroke="#8b181d" strokeWidth="3" />
            <circle id="svg-avatar-bg" cx="803" cy="478" r="174" fill={avatarIndex === 1 ? '#8b181d' : '#323232'} />

            {photoDataUrl ? (
              <image
                id="svg-photo"
                href={photoDataUrl}
                x={photoBox.x}
                y={photoBox.y}
                width={photoBox.w}
                height={photoBox.h}
                clipPath="url(#portrait-clip)"
                preserveAspectRatio="none"
              />
            ) : avatarIndex === 2 ? (
              <g id="svg-minimal-avatar" clipPath="url(#portrait-clip)">
                <circle cx="803" cy="437" r="68" fill="#FFFFFF" />
                <path d="M655 656c0-155 296-155 296 0" fill="#FFFFFF" />
                <circle cx="947" cy="348" r="88" fill="#8b181d" />
              </g>
            ) : (
              <text id="svg-initials" x="803" y="515" textAnchor="middle" fontSize="108" fontWeight="700">
                {initials}
              </text>
            )}
            </g>

            <g id="svg-name-lines">
              {nameLines.map((line, i) => (
                <text key={i} x="74" y={696 + i * 58} fontSize="48" fontWeight="700" letterSpacing="-1">
                  {line}
                </text>
              ))}
            </g>

            <path d="M74 858H1006" stroke="#323232" strokeWidth="2" />
            <rect x="74" y="894" width="9" height="60" fill="#8b181d" />
            <text x="102" y="918" fontSize="27" fontWeight="700" letterSpacing="1">GU TECH · KARACHI</text>
            <text x="102" y="957" fontSize="23">AI Talent Accelerator and Internship</text>
            <text x="1005" y="919" textAnchor="end" fontSize="22">LEARN. BUILD.</text>
            <text x="1005" y="953" textAnchor="end" fontSize="22">STAND OUT.</text>
            <text x="74" y="1005" fontSize="20" letterSpacing=".5">
              REGISTERED INTEREST · SUBJECT TO ORGANIZER CONFIRMATION
            </text>
          </g>
        </svg>
      </div>

      <label className="field-label" style={{ marginTop: '1.5rem' }}>
        Name on card
        <input
          id="card-name-input"
          type="text"
          maxLength={60}
          className="field-input"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
        />
      </label>

      <fieldset style={{ marginTop: '1.25rem', border: 0, padding: 0 }}>
        <legend style={{ marginBottom: '0.75rem', fontSize: '0.875rem' }}>Choose your avatar</legend>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {AVATAR_OPTIONS.map((label, idx) => {
            const active = !photoDataUrl && avatarIndex === idx;
            return (
              <MagnetizeButton
                key={label}
                type="button"
                className={active ? 'control-btn avatar-btn active' : 'control-btn avatar-btn'}
                aria-pressed={active}
                particleCount={8}
                attractRadius={32}
                particleClassName={active ? 'bg-[#8b181d]' : 'bg-white/75'}
                onClick={() => chooseAvatar(idx)}
              >
                {label}
              </MagnetizeButton>
            );
          })}
        </div>
      </fieldset>

      <input
        ref={photoInputRef}
        id="photo-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label="Choose a photo for your attending card"
        className="hidden"
        onChange={handlePhotoChange}
      />
      <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <MagnetizeButton
          type="button"
          id="upload-photo-btn"
          className="control-btn"
          disabled={busy}
          particleCount={8}
          attractRadius={34}
          onClick={() => {
            if (!busyRef.current) photoInputRef.current?.click();
          }}
        >
          {photoDataUrl ? 'Change photo' : 'Use my photo'}
        </MagnetizeButton>
        {photoDataUrl && (
          <MagnetizeButton
            type="button"
            id="remove-photo-btn"
            className="control-btn"
            particleCount={8}
            attractRadius={34}
            onClick={() => setPhoto(null)}
          >
            Remove photo
          </MagnetizeButton>
        )}
      </div>
      <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>
        JPG, PNG or WebP · Max 5 MB. You can also drop a photo onto the preview. Photos are processed only in your
        browser; they are not uploaded or saved.
      </p>

      {photo && (
        <div id="photo-framing" style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem' }}>
          {[
            ['Zoom', 'zoom-range', zoom, setZoom, 1, 3, 0.01],
            ['Horizontal', 'pan-x-range', panX, setPanX, 0, 100, 1],
            ['Vertical', 'pan-y-range', panY, setPanY, 0, 100, 1],
          ].map(([label, id, value, setter, min, max, step]) => (
            <label key={id} className="field-label" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ width: '5.5rem' }}>{label}</span>
              <input
                id={id}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => setter(Number(e.target.value))}
                style={{ flex: 1, accentColor: '#8b181d' }}
              />
            </label>
          ))}
          <div>
            <button type="button" className="control-btn" onClick={resetPhotoFraming}>
              Reset framing
            </button>
          </div>
        </div>
      )}

      <div className="card-actions-grid">
        <MagnetizeButton
          type="button"
          id="download-card-btn"
          className="control-btn primary"
          disabled={busy}
          particleCount={12}
          attractRadius={42}
          particleClassName="bg-[#ff8a8e]"
          onClick={handleDownloadCard}
        >
          {exporting ? 'Preparing…' : 'Download card · PNG'}
        </MagnetizeButton>
        <MagnetizeButton
          type="button"
          id="copy-caption-btn"
          className="control-btn"
          particleCount={10}
          attractRadius={38}
          onClick={handleCopyCaption}
        >
          Copy post caption
        </MagnetizeButton>
      </div>

      <details
        ref={captionDetailsRef}
        style={{ marginTop: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.2)', paddingBottom: '1rem' }}
      >
        <summary
          style={{
            display: 'flex',
            minHeight: '2.75rem',
            alignItems: 'center',
            fontSize: '0.875rem',
            textDecoration: 'underline',
            textUnderlineOffset: '4px',
          }}
        >
          View suggested caption
        </summary>
        <textarea
          ref={captionRef}
          id="caption-textarea"
          aria-label="Suggested social media caption"
          readOnly
          rows={6}
          className="field-textarea"
          style={{ fontSize: '0.875rem', lineHeight: '1.5rem' }}
          value={CAPTION_TEXT}
        />
      </details>

      <a
        href="https://www.linkedin.com/feed/?shareActive=true"
        target="_blank"
        rel="noreferrer"
        style={{
          marginTop: '0.75rem',
          display: 'inline-flex',
          minHeight: '2.75rem',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.875rem',
          fontWeight: 600,
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
        }}
      >
        Open LinkedIn to post ↗
      </a>
      <p style={{ fontSize: '0.875rem', lineHeight: '1.5rem' }}>
        Attach your downloaded card, paste the caption, and select GU TECH’s official page to tag it. This is a social
        card, not an admission pass.
      </p>
      <p id="card-notice" role="status" aria-live="polite" style={{ marginTop: '1rem', fontSize: '0.875rem', lineHeight: '1.5rem' }}>
        {cardNotice}
      </p>
    </section>
  );
}
