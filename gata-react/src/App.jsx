import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import GlanceStrip from './components/GlanceStrip.jsx';
import ProgramGallerySection from './components/ProgramGallerySection';
import AboutSection from './components/AboutSection.jsx';
import WorkshopsSection from './components/WorkshopsSection.jsx';
import InternshipSection from './components/InternshipSection.jsx';
import TimetableSection from './components/TimetableSection.jsx';
import ShowcaseSection from './components/ShowcaseSection.jsx';
import MentorsSection from './components/MentorsSection.jsx';
import FaqsSection from './components/FaqsSection.jsx';
import RegisterSection from './components/RegisterSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <GlanceStrip />
        <ProgramGallerySection />
        <AboutSection />
        <WorkshopsSection />
        <InternshipSection />
        <TimetableSection />
        <ShowcaseSection />
        <MentorsSection />
        <FaqsSection />
        <RegisterSection />
      </main>
      <Footer />
    </>
  );
}
