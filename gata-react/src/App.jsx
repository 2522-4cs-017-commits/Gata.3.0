import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import GlanceStrip from './components/GlanceStrip.jsx';
import ProgramGallerySection from './components/ProgramGallerySection';
import AboutSection from './components/AboutSection.jsx';
import WorkshopsSection from './components/WorkshopsSection.jsx';
import InternshipSection from './components/InternshipSection.jsx';
import TimetableSection from './components/TimetableSection.jsx';
import MentorsSection from './components/MentorsSection.jsx';
import FaqsSection from './components/FaqsSection.jsx';
import RegisterSection from './components/RegisterSection.jsx';
import RegisteredPage from './components/RegisteredPage.jsx';
import Footer from './components/Footer.jsx';
import PosterPage from './components/PosterPage.jsx';
import { POSTER_PATH, REGISTERED_PATH, usePathname } from './lib/navigation.js';

export default function App() {
  const pathname = usePathname();
  const onRegisteredPage = pathname === REGISTERED_PATH;
  const onPosterPage = pathname === POSTER_PATH;

  return (
    <>
      <a href={onRegisteredPage ? '#registered' : onPosterPage ? '#poster' : '#about'} className="skip-link">Skip to content</a>
      <Header />
      <main>
        {onRegisteredPage ? (
          <RegisteredPage />
        ) : onPosterPage ? (
          <PosterPage />
        ) : (
          <>
            <Hero />
            <GlanceStrip />
            <ProgramGallerySection />
            <AboutSection />
            <WorkshopsSection />
            <InternshipSection />
            <TimetableSection />
            <MentorsSection />
            <FaqsSection />
            <RegisterSection />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
