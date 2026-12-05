import React from 'react';

export default function Slide11EwanoResults() {
  return (
    <section className="slide-11">
      <header className="results-header">
        <div>
          <span className="results-eyebrow">EWANO / PRODUCT IMPACT</span>
          <h1>
            طراحی در مقیاس واقعی؛
            <span> فراتر از رابط کاربری</span>
          </h1>
          <p>
            اعتبار ۶ قسطه در مقیاس گسترده‌ای در اختیار کاربران قرار گرفت و بخشی
            از این ظرفیت توسط آن‌ها مورد استفاده قرار گرفت.
          </p>
        </div>

        <span className="results-period" dir="ltr">
          CREDIT / 06
        </span>
      </header>

      <main className="results-main">
        <div className="results-primary">
          <div className="result-block allocated">
            <span className="result-label">CREDIT ALLOCATED</span>
            <div className="result-number" dir="rtl">
              <strong>۸</strong>
              <span>همت</span>
            </div>
            <h2>اعتبار تخصیص‌یافته</h2>
            <p>ظرفیت اعتباری اختصاص‌یافته به کاربران</p>
          </div>

          <div className="result-connector">
            <span>از این میزان</span>
            <div />
            <span>CONSUMPTION</span>
          </div>

          <div className="result-block consumed">
            <span className="result-label">CREDIT CONSUMED</span>
            <div className="result-number" dir="rtl">
              <strong>۳</strong>
              <span>همت</span>
            </div>
            <h2>اعتبار مصرف‌شده</h2>
            <p>میزان اعتباری که کاربران استفاده کردند</p>
          </div>
        </div>

        <div className="results-bottom">
          <div className="consumption-ratio">
            <div className="ratio-heading">
              <span>نسبت مصرف به تخصیص</span>
              <strong dir="ltr">37.5%</strong>
            </div>
            <div className="ratio-track" dir="ltr">
              <span />
            </div>
            <p>۳ همت از مجموع ۸ همت اعتبار تخصیص‌یافته</p>
          </div>

          <div className="results-note">
            <span className="note-mark">↗</span>
            <p>
              طراحی تجربه اعتباری، در کنار ارزش محصول، باید مسیر استفاده از
              اعتبار را نیز برای کاربر روشن و قابل‌فهم کند.
            </p>
          </div>
        </div>
      </main>

      <footer className="results-footer">
        <span>MEASURABLE PRODUCT VALUE</span>
        <span>EWANO / SIX-INSTALLMENT CREDIT</span>
      </footer>
    </section>
  );
}
