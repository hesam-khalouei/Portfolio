import React from 'react';
import '../styles/slides/slide-20.css';

export default function Slide20MoreProjects() {
  return (
    <section className="slide-20 more-projects" dir="rtl">
      <div className="more-projects__container">
        <header className="more-projects__header">
          <div>
            <span className="more-projects__eyebrow">
              SELECTED WORK / DIGITAL EXPERIENCES
            </span>

            <h2 className="more-projects__title">
              طراحی برای تجربه‌های متفاوت
            </h2>

            <p className="more-projects__description">
              از خدمات حقوقی آنلاین تا پلتفرم‌های گردشگری و سفر.
            </p>
          </div>

          <span className="more-projects__index">05 / 05</span>
        </header>

        <div className="more-projects__projects">
          <article className="more-projects__project more-projects__project--law">
            <div className="more-projects__visual">
              <div className="more-projects__visual-label">
                <span>01</span>
                <span>DIGITAL LEGAL SERVICES</span>
              </div>

              <img
                src="/images/selected/bonyad-vokala.png"
                alt="نمایی از وب‌سایت بنیاد وکلا"
                loading="lazy"
              />
            </div>

            <div className="more-projects__info">
              <div>
                <span className="more-projects__type">SELECTED PROJECT</span>

                <h3>بنیاد وکلا</h3>

                <p>تجربه‌ای دیجیتال در حوزه خدمات حقوقی و مشاوره آنلاین.</p>
              </div>

              <span className="more-projects__arrow">↗</span>
            </div>
          </article>

          <article className="more-projects__project more-projects__project--travel">
            <div className="more-projects__visual">
              <div className="more-projects__visual-label">
                <span>02</span>
                <span>TRAVEL & TOURISM</span>
              </div>

              <img
                src="/images/selected/hodhod.png"
                alt="نمایی از وب‌سایت هدهد"
                loading="lazy"
              />
            </div>

            <div className="more-projects__info">
              <div>
                <span className="more-projects__type">SELECTED PROJECT</span>

                <h3>هدهد</h3>

                <p>وب‌سایت خدمات گردشگری، تور و پرواز.</p>
              </div>

              <span className="more-projects__arrow">↗</span>
            </div>
          </article>
        </div>

        <div className="more-projects__bottom">
          <span />
          <p>
            تجربه طراحی در محصولات و سرویس‌هایی با نیازها و زمینه‌های متفاوت.
          </p>
        </div>

        <footer className="more-projects__footer">
          <span>SELECTED PROJECTS</span>
          <span>PRODUCT DESIGN PORTFOLIO</span>
        </footer>
      </div>
    </section>
  );
}
