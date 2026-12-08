import { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Skills from '@/components/Skills';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Lightbox from '@/components/Lightbox';
import { useTheme } from '@/hooks/useTheme';
import { works, type WorkCategoryKey, type WorkItem } from '@/data/works';

export default function Home() {
  const { isDark, toggleTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<'all' | WorkCategoryKey>('all');
  const [lightboxWork, setLightboxWork] = useState<WorkItem | null>(null);

  const galleryWorks = useMemo(() => works.filter((w) => !w.heroOnly), []);

  const filteredWorks = useMemo(
    () =>
      activeCategory === 'all'
        ? galleryWorks
        : galleryWorks.filter((w) => w.category === activeCategory),
    [activeCategory, galleryWorks]
  );

  const lightboxList = useMemo(() => {
    if (!lightboxWork) return filteredWorks;
    if (lightboxWork.heroOnly) return [lightboxWork];
    return filteredWorks.some((w) => w.id === lightboxWork.id) ? filteredWorks : galleryWorks;
  }, [filteredWorks, lightboxWork, galleryWorks]);

  const handleJumpToCategory = (category: 'all' | WorkCategoryKey) => {
    setActiveCategory(category);
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen font-body text-[var(--ink-primary)]">
      {/* Pure Apple darkroom backdrop — artwork supplies all the color */}
      <div className="ambient-canvas" aria-hidden="true" />

      <div className="relative z-10">
        <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
        <main>
          <Hero
            onOpenWork={(work) => setLightboxWork(work)}
            onSelectCategory={handleJumpToCategory}
          />
          <Portfolio
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            works={filteredWorks}
            onOpenWork={(work) => setLightboxWork(work)}
          />
          <Skills />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>

      <Lightbox
        work={lightboxWork}
        works={lightboxList}
        onClose={() => setLightboxWork(null)}
        onSelect={(nextWork) => setLightboxWork(nextWork)}
      />
    </div>
  );
}
