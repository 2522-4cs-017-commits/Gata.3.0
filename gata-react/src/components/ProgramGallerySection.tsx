import { useEffect, useState } from 'react';
import { CircularGallery, type GalleryItem } from '@/components/ui/circular-gallery';

const GALLERY_ITEMS: GalleryItem[] = [
  {
    common: 'GATA 2.0 · Day 2',
    binomial: 'Design Thinking & Problem Framing',
    photo: {
      url: '/images/gata-day2-lecture.webp',
      text: 'GATA 2.0 Day 2 mentor explaining problem framing on the projector screen at GU TECH',
      pos: 'center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 2',
    binomial: 'Interactive Classroom Session',
    photo: {
      url: '/images/gata-day2-session.webp',
      text: 'GATA 2.0 Day 2 interactive classroom discussion with mentor and participants at GU TECH',
      pos: '65% center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 3',
    binomial: 'Participant Q&A & Engagement',
    photo: {
      url: '/images/gata-day3-qa.webp',
      text: 'GATA 2.0 Day 3 participant asking a question on microphone during the session',
      pos: 'center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 3',
    binomial: 'Hands-On Team Collaboration',
    photo: {
      url: '/images/gata-day3-collab.webp',
      text: 'GATA 2.0 Day 3 students collaborating together on a laptop during the workshop',
      pos: 'center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 3',
    binomial: 'Mentor-Guided Discussion',
    photo: {
      url: '/images/gata-day3-discussion.webp',
      text: 'GATA 2.0 Day 3 live discussion between participants and mentor at GU TECH',
      pos: 'center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 4',
    binomial: 'Python & Cybersecurity Session',
    photo: {
      url: '/images/gata-day4-python-cyber.webp',
      text: 'GATA 2.0 Day 4 session on Python and Cybersecurity with speaker and students',
      pos: 'center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 4',
    binomial: 'AI Threat Hunting Demo',
    photo: {
      url: '/images/gata-day4-threat-hunting.webp',
      text: 'GATA 2.0 Day 4 live AI-based threat hunting platform demonstration and Q&A',
      pos: 'center',
      by: 'GU TECH',
    },
  },
  {
    common: 'GATA 2.0 · Day 4',
    binomial: 'Cohort Learning Experience',
    photo: {
      url: '/images/gata-day4-cohort.webp',
      text: 'GATA 2.0 Day 4 cohort attending the Python and Cybersecurity workshop at GU TECH',
      pos: 'center',
      by: 'GU TECH',
    },
  },
];

function getResponsiveRadius(width: number) {
  if (width < 640) return 430;
  if (width < 1024) return 430;
  return 860;
}

export default function ProgramGallerySection() {
  const [radius, setRadius] = useState(() =>
    typeof window !== 'undefined' ? getResponsiveRadius(window.innerWidth) : 560
  );

  useEffect(() => {
    const handleResize = () => setRadius(getResponsiveRadius(window.innerWidth));
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="gallery" className="w-full bg-background text-foreground border-b border-white/15 py-16 sm:py-20 overflow-hidden">
      <div className="container flex flex-col items-center">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="display-heading">Program gallery</h2>
          <p className="text-sm text-muted-foreground mt-2">Drag with your mouse or scroll to rotate the gallery</p>
        </div>
        <div className="w-full h-[460px] sm:h-[520px] relative">
          <CircularGallery items={GALLERY_ITEMS} radius={radius} autoRotateSpeed={0.04} />
        </div>
      </div>
    </section>
  );
}
