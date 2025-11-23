import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NaxusSection } from './components/NaxusSection';
import { GoalSection } from './components/GoalSection';
import { VisionSection } from './components/VisionSection';
import { PhilosophySection } from './components/PhilosophySection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { translations } from './translations';

function App() {
  const t = translations.en;

  return (
    <div className="min-h-screen bg-white">
      <Navbar translations={t} />
      <HeroSection translations={t} />
      <NaxusSection translations={t} />
      <GoalSection translations={t} />
      <VisionSection translations={t} />
      <PhilosophySection translations={t} />
      <AboutSection translations={t} />
      <ContactSection translations={t} />
      <BlogSection translations={t} />
      <Footer translations={t} />
    </div>
  );
}

export default App;
