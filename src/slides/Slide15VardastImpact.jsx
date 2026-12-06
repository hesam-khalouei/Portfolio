import React from 'react';
import '../styles/slides/slide-15.css';

export default function Slide15VardastImpact() {
  return (
    <section className="slide-15 vardast-impact" dir="rtl">
      <div className="vardast-impact__container">
        <header className="vardast-impact__header">
          <div>
            <span className="vardast-impact__eyebrow">
              VARDAST / BUSINESS IMPACT
            </span>

            <h2 className="vardast-impact__title">
              تبدیل تجربه بهتر به رشد کسب‌وکار
            </h2>

            <p className="vardast-impact__description">
              توسعه سرویس مزایده در کنار طراحی تجربه‌ای متناسب با نیاز فروشندگان
              و مشتریان، به رشد فعالیت پلتفرم کمک کرد.
            </p>
          </div>

          <span className="vardast-impact__index">03 / 03</span>
        </header>

        <div className="vardast-impact__auction">
          <div className="vardast-impact__auction-copy">
            <span className="vardast-impact__label">PRODUCT DEVELOPMENT</span>

            <h3>سرویس مزایده</h3>

            <p>
              طراحی و توسعه سرویسی متمایز در پلتفرم وردست؛ راهکاری برای ایجاد
              تجربه‌ای متفاوت در فرایند خرید و افزایش تعامل کاربران با محصول.
            </p>

            <div className="vardast-impact__auction-result">
              <span className="vardast-impact__result-number">۵۲٪</span>
              <div>
                <strong>افزایش تعداد سفارش‌ها</strong>
                <span>در نتیجه راه‌اندازی سرویس مزایده</span>
              </div>
            </div>
          </div>

          <div className="vardast-impact__auction-visual">
            <div className="vardast-impact__visual-top">
              <span>AUCTION SERVICE</span>
              <span className="vardast-impact__visual-dot" />
            </div>

            <img
              src="/images/vardast/client.png"
              alt="نمای واقعی پنل مشتری وردست"
              loading="lazy"
            />

            <span className="vardast-impact__visual-caption">
              Vardast Client Platform
            </span>
          </div>
        </div>

        <div className="vardast-impact__growth">
          <div className="vardast-impact__growth-heading">
            <span className="vardast-impact__label">PLATFORM GROWTH</span>
            <h3>گسترش جامعه کاربران در شش ماه</h3>
          </div>

          <div className="vardast-impact__metrics">
            <div className="vardast-impact__metric">
              <span className="vardast-impact__metric-value">۲,۰۰۰+</span>
              <span className="vardast-impact__metric-title">
                فروشنده جذب‌شده
              </span>
              <span className="vardast-impact__metric-note">Sellers</span>
            </div>

            <div className="vardast-impact__metric-divider" />

            <div className="vardast-impact__metric">
              <span className="vardast-impact__metric-value">۵۰,۰۰۰+</span>
              <span className="vardast-impact__metric-title">
                مشتری جذب‌شده
              </span>
              <span className="vardast-impact__metric-note">Customers</span>
            </div>
          </div>

          <p className="vardast-impact__growth-note">
            از شروع پروژه تا شش ماه بعد
          </p>
        </div>

        <footer className="vardast-impact__footer">
          <span>VARDAST CASE STUDY</span>
          <span>PRODUCT DESIGN · BUSINESS GROWTH</span>
        </footer>
      </div>
    </section>
  );
}
