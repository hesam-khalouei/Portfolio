import React from 'react';
import '../styles/slides/slide-13.css';

export default function Slide13Vardast() {
  return (
    <section className="slide-13 vardast-intro" dir="rtl">
      <div className="vardast-intro__container">
        <header className="vardast-intro__topline">
          <span className="vardast-intro__eyebrow">
            SELECTED CASE STUDY / 03
          </span>
          <span className="vardast-intro__period">
            فروردین ۱۴۰۲ — شهریور ۱۴۰۳
          </span>
        </header>

        <div className="vardast-intro__main">
          <div className="vardast-intro__content">
            <div className="vardast-intro__brand">
              <span className="vardast-intro__brand-mark" />
              <span>VARDAST</span>
            </div>

            <h1 className="vardast-intro__title">
              ساخت تجربه یک
              <br />
              بازارگاه از صفر
            </h1>

            <p className="vardast-intro__description">
              طراحی و هدایت تجربه یک پلتفرم چندوجهی برای ارتباط فروشندگان و
              مشتریان؛ از شکل‌گیری محصول تا توسعه سرویس‌ها.
            </p>

            <div className="vardast-intro__role">
              <span className="vardast-intro__role-label">نقش من در پروژه</span>
              <strong>Design Manager</strong>
            </div>

            <div className="vardast-intro__tags">
              <span>Marketplace</span>
              <span>Product Design</span>
              <span>Design Management</span>
              <span>Growth</span>
            </div>
          </div>

          <div className="vardast-intro__visual">
            <div className="vardast-intro__visual-glow" />

            <div className="vardast-intro__panel vardast-intro__panel--client">
              <span className="vardast-intro__panel-label">CLIENT PANEL</span>
              <img
                src="/images/vardast/client.png"
                alt="پنل مشتری وردست"
                loading="lazy"
              />
            </div>

            <div className="vardast-intro__panel vardast-intro__panel--seller">
              <span className="vardast-intro__panel-label">SELLER PANEL</span>
              <img
                src="/images/vardast/seller.png"
                alt="پنل فروشنده وردست"
                loading="lazy"
              />
            </div>

            <div className="vardast-intro__panel vardast-intro__panel--admin">
              <span className="vardast-intro__panel-label">ADMIN PANEL</span>
              <img
                src="/images/vardast/admin.png"
                alt="پنل مدیریت وردست"
                loading="lazy"
              />
            </div>

            <span className="vardast-intro__visual-index">03</span>
          </div>
        </div>

        <footer className="vardast-intro__bottom">
          <span>PRODUCT DESIGN · MARKETPLACE</span>
          <span>VARDAST CASE STUDY</span>
        </footer>
      </div>
    </section>
  );
}
