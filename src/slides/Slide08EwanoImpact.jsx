import React from 'react';
import '../../src/styles/slides/slide-08.css';

export default function Slide08EwanoImpact() {
  return (
    <section className="slide-08 ewano-impact" dir="rtl">
      <div className="ewano-impact__container">
        <header className="ewano-impact__header">
          <span className="ewano-impact__eyebrow">EWANO / OUTCOMES</span>

          <h2 className="ewano-impact__title">
            نتیجه طراحی، در تجربه و عملکرد محصول
          </h2>

          <p className="ewano-impact__description">
            اثرگذاری در اوانو فقط به بهبود مسیرهای کاربری محدود نبود؛ در عملکرد
            محصولات اعتباری و تجربه بازپرداخت هم خودش را نشان داد.
          </p>
        </header>

        <div className="ewano-impact__content">
          <article className="ewano-impact__result ewano-impact__result--credit">
            <div className="ewano-impact__result-heading">
              <div>
                <span className="ewano-impact__label">CREDIT PRODUCT</span>
                <h3>اعتبار ۶ قسطه</h3>
              </div>

              <span className="ewano-impact__index">۰۱</span>
            </div>

            <div className="ewano-impact__metrics">
              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۸<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار تخصیص‌یافته
                </span>
              </div>

              <div className="ewano-impact__metric-divider" />

              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۳<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار مصرف‌شده
                </span>
              </div>
            </div>

            <div className="ewano-impact__image-frame">
              <img
                src="/images/ewano/6pay01.png"
                alt="نمای محصول اعتبار ۶ قسطه اوانو"
                loading="lazy"
              />
            </div>

            <p className="ewano-impact__result-note">
              بهبود مسیر فعال‌سازی این محصول، با رشد ۲۷ درصدی تخصیص اعتبار همراه
              بود.
            </p>
          </article>

          <article className="ewano-impact__result ewano-impact__result--campaign">
            <div className="ewano-impact__result-heading">
              <div>
                <span className="ewano-impact__label">CREDIT CAMPAIGN</span>
                <h3>کمپین اعتباری</h3>
              </div>

              <span className="ewano-impact__index">۰۲</span>
            </div>

            <div className="ewano-impact__metrics">
              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۱۰
                  <small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار تخصیص‌یافته
                </span>
              </div>

              <div className="ewano-impact__metric-divider" />

              <div className="ewano-impact__metric">
                <span className="ewano-impact__metric-value">
                  ۳<small>همت</small>
                </span>
                <span className="ewano-impact__metric-label">
                  اعتبار مصرف‌شده تا زمان ثبت داده
                </span>
              </div>
            </div>

            <div className="ewano-impact__image-frame ewano-impact__image-frame--campaign">
              <img
                src="/images/ewano/10bilion.png"
                alt="تصویر کمپین اعتباری اوانو"
                loading="lazy"
              />
            </div>

            <p className="ewano-impact__result-note">
              عملکرد کمپین از هدف تعیین‌شده فراتر رفت.
            </p>
          </article>
        </div>

        <div className="ewano-impact__repayment">
          <div className="ewano-impact__repayment-icon">
            <span>↗</span>
          </div>

          <div className="ewano-impact__repayment-content">
            <span className="ewano-impact__label">REPAYMENT EXPERIENCE</span>

            <h3>بهبود تجربه بازپرداخت</h3>

            <p>
              بهبود تجربه و مسیرهای بازپرداخت، به کاهش تأخیر در تسویه اقساط کمک
              کرد.
            </p>
          </div>

          <span className="ewano-impact__repayment-tag">اثرگذاری تجربه‌ای</span>
        </div>

        <footer className="ewano-impact__footer">
          <span>EWANO CASE STUDY</span>
          <span>PRODUCT DESIGN · FINTECH</span>
        </footer>
      </div>
    </section>
  );
}
