import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { GoalsSection } from './components/GoalsSection';
import { HeroSection } from './components/HeroSection';
import { LabJourneySection } from './components/LabJourneySection';
import { MatrixBackground } from './components/MatrixBackground';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { ToolsSection } from './components/ToolsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080B12] text-slate-200">
        <MatrixBackground />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ToolsSection />
            <LabJourneySection />
            <EducationSection />
            <GoalsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
