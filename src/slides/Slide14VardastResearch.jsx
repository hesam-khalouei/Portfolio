import React from 'react';
import '../styles/slides/slide-14.css';

export default function Slide14VardastResearch() {
  return (
    <section className="slide-14 vardast-research" dir="rtl">
      <div className="vardast-research__container">
        <header className="vardast-research__header">
          <div>
            <span className="vardast-research__eyebrow">
              VARDAST / USER BEHAVIOR
            </span>

            <h2 className="vardast-research__title">
              تصمیم‌گیری بر اساس رفتار واقعی کاربران
            </h2>

            <p className="vardast-research__description">
              به‌جای تکیه بر حدس، مسیرهای کاربران را بررسی می‌کردیم و طراحی را
              با مشاهده رفتار آن‌ها بهبود می‌دادیم.
            </p>
          </div>

          <span className="vardast-research__index">02 / 03</span>
        </header>

        <div className="vardast-research__main">
          <div className="vardast-research__visuals">
            <figure className="vardast-research__visual vardast-research__visual--behavior">
              <div className="vardast-research__visual-heading">
                <span>USER BEHAVIOR</span>
                <span>01</span>
              </div>

              <div className="vardast-research__image">
                <img
                  src="/images/vardast/behavior.png"
                  alt="مستندات بررسی رفتار کاربران در وردست"
                  loading="lazy"
                />
              </div>

              <figcaption>بررسی رفتار کاربران و مسیرهای تعامل</figcaption>
            </figure>

            <figure className="vardast-research__visual vardast-research__visual--testing">
              <div className="vardast-research__visual-heading">
                <span>A/B TESTING</span>
                <span>02</span>
              </div>

              <div className="vardast-research__image">
                <img
                  src="/images/vardast/competitive.png"
                  alt="مستندات و نمونه‌های طراحی در فرایند بررسی و تست"
                  loading="lazy"
                />
              </div>

              <figcaption>ارزیابی و مقایسه راهکارهای طراحی</figcaption>
            </figure>
          </div>

          <div className="vardast-research__process">
            <span className="vardast-research__section-label">
              DESIGN APPROACH
            </span>

            <div className="vardast-research__step">
              <span className="vardast-research__step-number">01</span>
              <div>
                <h3>مشاهده رفتار</h3>
                <p>
                  استفاده از Hotjar برای بررسی تعامل کاربران و شناخت مسیرهای
                  استفاده از محصول.
                </p>
              </div>
            </div>

            <div className="vardast-research__connector" />

            <div className="vardast-research__step">
              <span className="vardast-research__step-number">02</span>
              <div>
                <h3>آزمودن راهکارها</h3>
                <p>
                  استفاده از تست‌های A/B برای ارزیابی و مقایسه گزینه‌های مختلف
                  طراحی.
                </p>
              </div>
            </div>

            <div className="vardast-research__connector" />

            <div className="vardast-research__step">
              <span className="vardast-research__step-number">03</span>
              <div>
                <h3>بهبود تجربه</h3>
                <p>
                  اصلاح مسیرهای کاربری و تصمیم‌گیری بر اساس آنچه در رفتار
                  کاربران مشاهده می‌شد.
                </p>
              </div>
            </div>
          </div>
        </div>

        <footer className="vardast-research__footer">
          <span>VARDAST CASE STUDY</span>
          <span>USER BEHAVIOR · ITERATIVE DESIGN</span>
        </footer>
      </div>
    </section>
  );
}
