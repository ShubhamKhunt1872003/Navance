import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GoalSection } from './components/GoalSection';
import { VisionSection } from './components/VisionSection';
import { PhilosophySection } from './components/PhilosophySection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { translations } from './translations';

function App() {
  const [language, setLanguage] = useState<'en' | 'de'>('en');
  const t = translations[language];

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        translations={t}
      />
      <HeroSection translations={t} />
      <GoalSection translations={t} />
      <VisionSection translations={t} />
      <PhilosophySection translations={t} />
      <AboutSection translations={t} />
      <ContactSection translations={t} />
      <BlogSection translations={t} />
      <Footer
        language={language}
        onLanguageChange={setLanguage}
        translations={t}
      />
    </div>
  );
}

export default App;
