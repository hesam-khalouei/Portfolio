import { useCallback, useEffect, useState } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import ImageLightbox from './components/ImageLightbox';
import { slides } from './data/slides';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = slides.length;
  const ActiveSlide = slides[activeIndex]?.component;

  const next = useCallback(() => {
    setActiveIndex((index) => Math.min(index + 1, total - 1));
  }, [total]);

  const previous = useCallback(() => {
    setActiveIndex((index) => Math.max(index - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target?.tagName)) {
        return;
      }

      if (event.key === 'ArrowLeft' || event.key === 'PageDown') {
        event.preventDefault();
        next();
      }

      if (event.key === 'ArrowRight' || event.key === 'PageUp') {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [next, previous]);

  return (
    <main className="portfolio-app">
      <Header />

      <section
        className="slide-stage"
        key={activeIndex}
        aria-label={`اسلاید ${activeIndex + 1} از ${total}`}
      >
        <div className="slide-content">{ActiveSlide && <ActiveSlide />}</div>
      </section>

      <Footer
        current={activeIndex + 1}
        total={total}
        onPrevious={previous}
        onNext={next}
      />

      <ImageLightbox />
    </main>
  );
}
