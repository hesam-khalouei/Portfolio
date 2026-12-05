import React from 'react';

const steps = [
  {
    number: '01',
    title: 'شروع فعال‌سازی',
    description: 'ورود کاربر به فرایند دریافت و فعال‌سازی اعتبار',
    tag: 'ENTRY POINT',
  },
  {
    number: '02',
    title: 'تکمیل اطلاعات',
    description: 'ارائه اطلاعات و انجام مراحل موردنیاز محصول',
    tag: 'INFORMATION',
  },
  {
    number: '03',
    title: 'بررسی و تأیید',
    description: 'عبور از مراحل بررسی و تأیید درخواست',
    tag: 'VERIFICATION',
  },
  {
    number: '04',
    title: 'اعتبار فعال',
    description: 'نمایش وضعیت اعتبار و آماده‌سازی برای استفاده',
    tag: 'ACTIVATION',
  },
];

export default function Slide09EwanoActivation() {
  return (
    <section className="slide-09">
      <header className="activation-header">
        <div>
          <span className="activation-eyebrow">EWANO / PRODUCT EXPERIENCE</span>

          <h1>
            مسیر فعال‌سازی؛
            <span> از درخواست تا استفاده</span>
          </h1>

          <p>
            طراحی تجربه‌ای شفاف برای هدایت کاربر در مسیر فعال‌سازی اعتبار و درک
            وضعیت درخواست در هر مرحله.
          </p>
        </div>

        <div className="activation-side-note" dir="ltr">
          <span>USER JOURNEY</span>
          <strong>01 — 04</strong>
          <span>CREDIT ACTIVATION</span>
        </div>
      </header>

      <div className="activation-journey">
        <div className="journey-topline">
          <span>THE ACTIVATION FLOW</span>
          <span>مسیر تجربه کاربر</span>
        </div>

        <div className="journey-steps">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <article
                className={`journey-step ${index === 3 ? 'journey-step-final' : ''}`}>
                <div className="journey-step-top">
                  <span className="journey-number">{step.number}</span>
                  <span className="journey-tag" dir="ltr">
                    {step.tag}
                  </span>
                </div>

                <div className="journey-step-body">
                  <span className="journey-marker">
                    {index === 3 ? '✓' : '0' + (index + 1)}
                  </span>
                  <h2>{step.title}</h2>
                  <p>{step.description}</p>
                </div>

                <div className="journey-step-bottom">
                  <span>{index === 3 ? 'END POINT' : 'NEXT STEP'}</span>
                  <span className="journey-step-line" />
                </div>
              </article>

              {index !== steps.length - 1 && (
                <div className="journey-connector" aria-hidden="true">
                  <span>←</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="activation-principles">
        <div className="principle-heading">
          <span>DESIGN FOCUS</span>
          <strong>تمرکز طراحی</strong>
        </div>

        <div className="principle">
          <span>۰۱</span>
          <p>شفافیت در مراحل و الزامات</p>
        </div>

        <div className="principle">
          <span>۰۲</span>
          <p>نمایش قابل‌فهم وضعیت درخواست</p>
        </div>

        <div className="principle">
          <span>۰۳</span>
          <p>کاهش ابهام در ادامه مسیر</p>
        </div>
      </div>

      <footer className="activation-footer">
        <span>EWANO CREDIT EXPERIENCE</span>
        <span>ACTIVATION JOURNEY / 2026</span>
      </footer>
    </section>
  );
}
