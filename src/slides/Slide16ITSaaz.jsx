import React from 'react';
import '../styles/slides/slide-16.css';

export default function Slide16ITSaaz() {
  return (
    <section className="slide-16 itsaaz-intro" dir="rtl">
      <div className="itsaaz-intro__container">
        <header className="itsaaz-intro__header">
          <div>
            <span className="itsaaz-intro__eyebrow">
              PRODUCT DESIGN / IT SAAZ
            </span>

            <h2 className="itsaaz-intro__title">طراحی تجربه خدمات دیجیتال</h2>

            <p className="itsaaz-intro__description">
              در ITSaaz روی محصولاتی کار کردم که دسترسی به خدمات دیجیتال را برای
              کاربران و کسب‌وکارها ساده‌تر می‌کردند؛ از اپلیکیشن موبایل تا
              پنل‌های مدیریتی و سازمانی.
            </p>
          </div>

          <span className="itsaaz-intro__index">01 / 04</span>
        </header>

        <div className="itsaaz-intro__hero">
          <div className="itsaaz-intro__hero-copy">
            <div className="itsaaz-intro__role">
              <span className="itsaaz-intro__role-dot" />
              PRODUCT DESIGNER
            </div>

            <h3>
              از خدمات حضوری
              <br />
              تا تجربه‌های آنلاین
            </h3>

            <p>
              طراحی تجربه‌هایی برای دسترسی آنلاین به خدماتی مثل سجام و احراز
              هویت، در کنار ابزارهای دیجیتال مورد استفاده شرکت‌ها و دفاتر
              پیشخوان.
            </p>

            <div className="itsaaz-intro__period">
              <span>دوره همکاری</span>
              <strong>آبان ۱۴۰۰ — اسفند ۱۴۰۱</strong>
            </div>
          </div>

          <div className="itsaaz-intro__hero-visual">
            <div className="itsaaz-intro__phone-frame">
              <img
                src="/images/itsaaz/hamrahehushmand.png"
                alt="تصویر اپلیکیشن همراه هوشمند"
                loading="lazy"
              />
            </div>

            <div className="itsaaz-intro__visual-caption">
              <span>01</span>
              <div>
                <strong>همراه هوشمند</strong>
                <small>Digital Services Application</small>
              </div>
            </div>
          </div>
        </div>

        <div className="itsaaz-intro__products">
          <div className="itsaaz-intro__products-heading">
            <span>PRODUCT ECOSYSTEM</span>
            <span>محصولات و حوزه‌های طراحی</span>
          </div>

          <div className="itsaaz-intro__product-grid">
            <article className="itsaaz-intro__product">
              <div className="itsaaz-intro__product-image">
                <img
                  src="/images/itsaaz/hamrahehushmand.png"
                  alt="نمای اپلیکیشن همراه هوشمند"
                  loading="lazy"
                />
              </div>

              <div className="itsaaz-intro__product-info">
                <span>01 / MOBILE APP</span>
                <h4>همراه هوشمند</h4>
                <p>دسترسی آنلاین به خدمات دیجیتال</p>
              </div>
            </article>

            <article className="itsaaz-intro__product">
              <div className="itsaaz-intro__product-image">
                <img
                  src="/images/itsaaz/ithub.png"
                  alt="نمای پنل IT Hub"
                  loading="lazy"
                />
              </div>

              <div className="itsaaz-intro__product-info">
                <span>02 / B2B PLATFORM</span>
                <h4>IT Hub</h4>
                <p>فروش و مدیریت API برای سازمان‌ها</p>
              </div>
            </article>

            <article className="itsaaz-intro__product">
              <div className="itsaaz-intro__product-image">
                <img
                  src="/images/itsaaz/dashboard.png"
                  alt="نمای پنل دفاتر پیشخوان"
                  loading="lazy"
                />
              </div>

              <div className="itsaaz-intro__product-info">
                <span>03 / MANAGEMENT PANEL</span>
                <h4>پنل دفاتر پیشخوان</h4>
                <p>ابزار دیجیتال مورد استفاده دفاتر پیشخوان</p>
              </div>
            </article>
          </div>
        </div>

        <footer className="itsaaz-intro__footer">
          <span>IT SAAZ CASE STUDY</span>
          <span>PRODUCT DESIGN · DIGITAL SERVICES</span>
        </footer>
      </div>
    </section>
  );
}
