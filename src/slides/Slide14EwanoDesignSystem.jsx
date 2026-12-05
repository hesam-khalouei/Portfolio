import React from 'react';

const systemLayers = [
  {
    number: '01',
    title: 'Foundations',
    description: 'رنگ، تایپوگرافی، فاصله‌گذاری و اصول پایه',
  },
  {
    number: '02',
    title: 'Components',
    description: 'کامپوننت‌های مشترک و قابل استفاده مجدد',
  },
  {
    number: '03',
    title: 'Patterns',
    description: 'الگوهای تعاملی و راهکارهای تکرارشونده',
  },
  {
    number: '04',
    title: 'Documentation',
    description: 'مستندسازی و قواعد استفاده از سیستم',
  },
];

export default function Slide14EwanoDesignSystem() {
  return (
    <section className="slide-14">
      <header className="design-system-header">
        <div>
          <span className="design-system-eyebrow">
            EWANO / DESIGN INFRASTRUCTURE
          </span>
          <h1>
            طراحی در مقیاس؛
            <span> فراتر از یک محصول</span>
          </h1>
          <p>
            توسعه و مدیریت سیستم طراحی برای ایجاد زبان بصری مشترک، افزایش
            هماهنگی و تسهیل توسعه محصولات.
          </p>
        </div>

        <div className="design-system-index" dir="ltr">
          <strong>DS</strong>
          <span>DESIGN SYSTEM</span>
        </div>
      </header>

      <div className="design-system-content">
        <div className="system-architecture">
          <div className="architecture-top">
            <span>DESIGN SYSTEM ARCHITECTURE</span>
            <span>01 — 04</span>
          </div>

          <div className="architecture-stack">
            {systemLayers.map((layer, index) => (
              <article
                className={`architecture-layer architecture-layer-${index + 1}`}
                key={layer.number}>
                <span className="architecture-number">{layer.number}</span>
                <div className="architecture-layer-content">
                  <h2>{layer.title}</h2>
                  <p>{layer.description}</p>
                </div>
                <span className="architecture-plus">+</span>
              </article>
            ))}
          </div>

          <div className="architecture-caption">
            <span>ONE SHARED LANGUAGE</span>
            <span>CONSISTENCY ACROSS PRODUCTS</span>
          </div>
        </div>

        <aside className="design-system-impact">
          <span className="impact-eyebrow">DESIGN & DELIVERY IMPACT</span>

          <div className="impact-number" dir="ltr">
            <strong>30</strong>
            <span>%</span>
          </div>

          <h3>کاهش زمان تحویل طراحی به توسعه</h3>

          <p>
            با ایجاد ساختار مشترک، استفاده مجدد از کامپوننت‌ها و هماهنگی بهتر
            میان طراحی و توسعه.
          </p>

          <div className="impact-divider" />

          <div className="impact-detail">
            <span>۵+</span>
            <p>محصول با زبان طراحی مشترک</p>
          </div>
        </aside>
      </div>

      <footer className="design-system-footer">
        <span>14 / EWANO CASE STUDY</span>
        <span>SCALABLE DESIGN FOUNDATION</span>
      </footer>
    </section>
  );
}
