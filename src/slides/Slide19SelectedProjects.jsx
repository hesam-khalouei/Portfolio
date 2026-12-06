import React from 'react';
import '../styles/slides/slide-19.css';

export default function Slide19SelectedProjects() {
  return (
    <section className="slide-19 selected-projects" dir="rtl">
      <div className="selected-projects__container">
        <header className="selected-projects__header">
          <div>
            <span className="selected-projects__eyebrow">
              SELECTED WORK / OTHER PROJECTS
            </span>

            <h2 className="selected-projects__title">
              تجربه‌هایی فراتر از کیس‌استادی‌های اصلی
            </h2>

            <p className="selected-projects__description">
              در کنار پروژه‌های اصلی، تجربه طراحی در حوزه‌های دیگری از خدمات
              دیجیتال و محصولات سازمانی.
            </p>
          </div>

          <span className="selected-projects__index">04 / 04</span>
        </header>

        <div className="selected-projects__grid">
          <article className="selected-projects__card selected-projects__card--insurance">
            <div className="selected-projects__card-top">
              <span className="selected-projects__number">01</span>
              <span className="selected-projects__category">INSURANCE</span>
            </div>

            <div className="selected-projects__image selected-projects__image--insurance">
              <img
                src="/images/selected/bimeh-dey.png"
                alt="تصویر پروژه بیمه دی"
                loading="lazy"
              />
            </div>

            <div className="selected-projects__card-info">
              <div>
                <span className="selected-projects__project-label">
                  SELECTED PROJECT
                </span>
                <h3>بیمه دی</h3>
              </div>

              <span className="selected-projects__arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </article>

          <article className="selected-projects__card selected-projects__card--municipality">
            <div className="selected-projects__card-top">
              <span className="selected-projects__number">02</span>
              <span className="selected-projects__category">
                DATA & DASHBOARD
              </span>
            </div>

            <div className="selected-projects__image selected-projects__image--municipality">
              <img
                src="/images/selected/municipality-dashboard.png"
                alt="تصویر داشبورد شهرداری"
                loading="lazy"
              />
            </div>

            <div className="selected-projects__card-info">
              <div>
                <span className="selected-projects__project-label">
                  SELECTED PROJECT
                </span>
                <h3>داشبورد شهرداری</h3>
              </div>

              <span className="selected-projects__arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </article>
        </div>

        <div className="selected-projects__bottom">
          <span className="selected-projects__bottom-line" />
          <p>
            مجموعه‌ای از تجربه‌های طراحی در حوزه‌های مختلف محصول و خدمات
            دیجیتال.
          </p>
        </div>

        <footer className="selected-projects__footer">
          <span>SELECTED PROJECTS</span>
          <span>PRODUCT DESIGN PORTFOLIO</span>
        </footer>
      </div>
    </section>
  );
}
