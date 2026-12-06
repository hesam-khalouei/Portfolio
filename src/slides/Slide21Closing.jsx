import React from 'react';
import '../styles/slides/slide-21.css';

export default function Slide22FinalPage() {
  return (
    <section className="slide-22 final-page" dir="rtl">
      <div className="final-page__container">
        <header className="final-page__header">
          <span>AMIRHOSSEIN KHALOUEI</span>
          <span>PRODUCT DESIGN PORTFOLIO · 2026</span>
        </header>

        <main className="final-page__main">
          <div className="final-page__statement">
            <span className="final-page__eyebrow">THE NEXT CHAPTER</span>

            <h1>
              هر تجربه خوب،
              <br />
              <span>شروع یک مسیر تازه‌ست.</span>
            </h1>

            <p>
              اینجا پایان مرور تجربه‌های منه؛ اما همیشه برای ساختن تجربه‌های
              بهتر، یادگیری و همکاری‌های تازه آماده‌ام.
            </p>

            <div className="final-page__contact">
              <span>LET'S CONNECT</span>
              <a
                href="https://hesamkhalouei.ir"
                target="_blank"
                rel="noreferrer">
                hesamkhalouei.ir
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="final-page__visual" aria-hidden="true">
            <div className="final-page__circle final-page__circle--outer" />
            <div className="final-page__circle final-page__circle--middle" />
            <div className="final-page__circle final-page__circle--inner">
              <span>01</span>
              <span>∞</span>
            </div>

            <span className="final-page__orbit-label">ALWAYS IN PROGRESS</span>
            <span className="final-page__orbit-dot" />
          </div>
        </main>

        <footer className="final-page__footer">
          <span>DESIGN WITH PURPOSE.</span>
          <span>BUILT AROUND PEOPLE.</span>
          <span>READY FOR WHAT'S NEXT.</span>
        </footer>
      </div>
    </section>
  );
}
