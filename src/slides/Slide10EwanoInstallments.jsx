import React from 'react';

const improvements = [
  {
    number: '01',
    title: 'بازنگری مسیر',
    description: 'بررسی مراحل فعال‌سازی و شناسایی نقاط پیچیدگی تجربه',
  },
  {
    number: '02',
    title: 'ساده‌سازی فرایند',
    description: 'کاهش مراحل و تعاملات غیرضروری در مسیر فعال‌سازی',
  },
  {
    number: '03',
    title: 'شفافیت بیشتر',
    description: 'ارائه مسیر قابل‌درک‌تر برای تکمیل درخواست اعتبار',
  },
];

export default function Slide10EwanoInstallments() {
  return (
    <section className="slide-10">
      <header className="installments-header">
        <span className="installments-eyebrow">
          EWANO / SIX-INSTALLMENT CREDIT
        </span>

        <div className="installments-title-row">
          <div>
            <h1>
              یک مسیر کوتاه‌تر،
              <span> تجربه‌ای روان‌تر</span>
            </h1>
            <p>
              بازطراحی فرایند فعال‌سازی اعتبار ۶ قسطه با تمرکز بر ساده‌سازی
              تجربه و کاهش پیچیدگی مسیر کاربر.
            </p>
          </div>

          <div className="installments-index" dir="ltr">
            <span>DESIGN CASE</span>
            <strong>06</strong>
          </div>
        </div>
      </header>

      <main className="installments-content">
        <div className="installments-process">
          <div className="process-heading">
            <span>DESIGN APPROACH</span>
            <span>رویکرد بهبود تجربه</span>
          </div>

          <div className="improvement-list">
            {improvements.map((item) => (
              <article className="improvement-item" key={item.number}>
                <span className="improvement-number">{item.number}</span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
                <span className="improvement-arrow">↙</span>
              </article>
            ))}
          </div>
        </div>

        <aside className="installments-impact">
          <div className="impact-top">
            <span>BUSINESS IMPACT</span>
            <span className="impact-indicator" />
          </div>

          <div className="impact-value" dir="ltr">
            <strong>27</strong>
            <span>%</span>
          </div>

          <h2>رشد تخصیص اعتبار</h2>
          <p>
            پس از کوتاه‌سازی فرایند فعال‌سازی اعتبار ۶ قسطه، میزان تخصیص اعتبار
            ۲۷ درصد رشد کرد.
          </p>

          <div className="impact-bottom">
            <span>6-INSTALLMENT CREDIT</span>
            <span>+27%</span>
          </div>
        </aside>
      </main>

      <footer className="installments-footer">
        <span>SIMPLIFY THE JOURNEY</span>
        <span>EWANO PRODUCT DESIGN</span>
      </footer>
    </section>
  );
}
