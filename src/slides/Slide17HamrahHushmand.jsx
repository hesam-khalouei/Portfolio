import React from 'react';
import '../styles/slides/slide-17.css';

export default function Slide17HamrahHushmand() {
  return (
    <section className="slide-17 hamrah-hushmand" dir="rtl">
      <div className="hamrah-hushmand__container">
        <header className="hamrah-hushmand__header">
          <div>
            <span className="hamrah-hushmand__eyebrow">
              IT SAAZ / MOBILE EXPERIENCE
            </span>

            <h2 className="hamrah-hushmand__title">
              همراه هوشمند؛ دسترسی آسان‌تر به خدمات دیجیتال
            </h2>

            <p className="hamrah-hushmand__description">
              طراحی تجربه‌ای برای انجام آنلاین خدماتی که پیش از این نیازمند
              مراجعه حضوری به دفاتر پیشخوان بودند.
            </p>
          </div>

          <span className="hamrah-hushmand__index">02 / 04</span>
        </header>

        <div className="hamrah-hushmand__main">
          <div className="hamrah-hushmand__story">
            <div className="hamrah-hushmand__problem">
              <span className="hamrah-hushmand__section-label">
                THE CHALLENGE
              </span>

              <h3>
                کاهش وابستگی به
                <br />
                مراجعه حضوری
              </h3>

              <p>
                برای استفاده از برخی خدمات دیجیتال، کاربران باید به دفاتر
                پیشخوان مراجعه می‌کردند. همراه هوشمند با هدف فراهم‌کردن امکان
                دسترسی آنلاین به این خدمات طراحی شد.
              </p>
            </div>

            <div className="hamrah-hushmand__services">
              <span className="hamrah-hushmand__section-label">
                DIGITAL SERVICES
              </span>

              <div className="hamrah-hushmand__service">
                <span className="hamrah-hushmand__service-number">01</span>
                <div>
                  <strong>سجام</strong>
                  <span>دسترسی آنلاین به خدمات سجام</span>
                </div>
              </div>

              <div className="hamrah-hushmand__service">
                <span className="hamrah-hushmand__service-number">02</span>
                <div>
                  <strong>احراز هویت</strong>
                  <span>امکان انجام فرایند احراز هویت آنلاین</span>
                </div>
              </div>
            </div>

            <div className="hamrah-hushmand__role">
              <span>MY ROLE</span>
              <strong>Product Design</strong>
            </div>
          </div>

          <div className="hamrah-hushmand__visual">
            <div className="hamrah-hushmand__visual-glow" />

            <div className="hamrah-hushmand__screen hamrah-hushmand__screen--back">
              <img
                src="/images/itsaaz/1.png"
                alt="تصویر تکمیلی از اپلیکیشن همراه هوشمند"
                loading="lazy"
              />
            </div>

            <div className="hamrah-hushmand__screen hamrah-hushmand__screen--front">
              <img
                src="/images/itsaaz/hamrahehushmand.png"
                alt="نمای اصلی اپلیکیشن همراه هوشمند"
                loading="lazy"
              />
            </div>

            <div className="hamrah-hushmand__visual-caption">
              <span className="hamrah-hushmand__caption-dot" />
              <div>
                <strong>همراه هوشمند</strong>
                <small>Mobile Application</small>
              </div>
            </div>
          </div>
        </div>

        <footer className="hamrah-hushmand__footer">
          <span>IT SAAZ CASE STUDY</span>
          <span>MOBILE APP · DIGITAL SERVICES</span>
        </footer>
      </div>
    </section>
  );
}
