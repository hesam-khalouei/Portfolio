import React from 'react';
import '../styles/slides/slide-12.css';

export default function Slide12PostexDesignSystem() {
  return (
    <section className="slide-12 postex-ds" dir="rtl">
      <div className="postex-ds__container">
        <header className="postex-ds__header">
          <div>
            <span className="postex-ds__eyebrow">POSTEX / DESIGN SYSTEM</span>

            <h2 className="postex-ds__title">
              ایجاد زبان مشترک برای طراحی محصول
            </h2>

            <p className="postex-ds__description">
              ساخت و مدیریت دیزاین سیستم با هدف ایجاد ساختاری منسجم برای طراحی
              محصولات و سرویس‌های پستکس.
            </p>
          </div>

          <span className="postex-ds__index">03 / 03</span>
        </header>

        <div className="postex-ds__main">
          <div className="postex-ds__visual">
            <div className="postex-ds__visual-top">
              <span>POSTEX DESIGN SYSTEM</span>
              <span className="postex-ds__visual-dot" />
            </div>

            <div className="postex-ds__image">
              <img
                src="/images/postex/design-system.png"
                alt="نمای دیزاین سیستم پستکس"
                loading="lazy"
              />
            </div>

            <div className="postex-ds__visual-bottom">
              <span>COMPONENTS & UI LIBRARY</span>
              <span>POSTEX</span>
            </div>
          </div>

          <div className="postex-ds__details">
            <div className="postex-ds__role">
              <span className="postex-ds__role-mark">01</span>
              <div>
                <span className="postex-ds__section-label">MY ROLE</span>
                <h3>Team Lead Design</h3>
                <p>
                  مسئولیت ایجاد و مدیریت دیزاین سیستم در کنار هدایت تیم طراحی.
                </p>
              </div>
            </div>

            <div className="postex-ds__divider" />

            <div className="postex-ds__focus">
              <span className="postex-ds__section-label">
                DESIGN SYSTEM FOCUS
              </span>

              <div className="postex-ds__focus-item">
                <span className="postex-ds__focus-number">A</span>
                <div>
                  <strong>ساختار و استانداردها</strong>
                  <p>ایجاد چارچوب مشترک برای طراحی رابط محصولات.</p>
                </div>
              </div>

              <div className="postex-ds__focus-item">
                <span className="postex-ds__focus-number">B</span>
                <div>
                  <strong>کامپوننت‌های مشترک</strong>
                  <p>ایجاد مجموعه‌ای از اجزای قابل استفاده در طراحی محصولات.</p>
                </div>
              </div>

              <div className="postex-ds__focus-item">
                <span className="postex-ds__focus-number">C</span>
                <div>
                  <strong>مدیریت و توسعه مستمر</strong>
                  <p>
                    نگهداری و مدیریت ساختار دیزاین سیستم در طول توسعه محصولات.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="postex-ds__footer">
          <span>POSTEX CASE STUDY</span>
          <span>DESIGN LEADERSHIP · DESIGN SYSTEM</span>
        </footer>
      </div>
    </section>
  );
}
