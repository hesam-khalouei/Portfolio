import React from 'react';

export default function Slide13EwanoRepayment() {
  const principles = [
    {
      number: '01',
      title: 'شفافیت بدهی',
      description: 'نمایش روشن مبلغ و وضعیت بدهی کاربر',
    },
    {
      number: '02',
      title: 'وضوح وضعیت',
      description: 'قابل‌درک کردن وضعیت پرداخت و تسویه',
    },
    {
      number: '03',
      title: 'مسیر پرداخت',
      description: 'دسترسی ساده‌تر به ادامه فرایند بازپرداخت',
    },
  ];

  return (
    <section className="slide-13">
      <header className="repayment-header">
        <span className="repayment-eyebrow">EWANO / REPAYMENT EXPERIENCE</span>
        <h1>
          بازپرداخت اعتبار؛
          <span> تجربه‌ای شفاف‌تر</span>
        </h1>
        <p>
          بازطراحی تجربه بازپرداخت با تمرکز بر درک بهتر تعهدات مالی، وضعیت بدهی
          و مسیر پرداخت.
        </p>
      </header>

      <div className="repayment-main">
        <div className="repayment-visual">
          <div className="repayment-visual-top">
            <span>REPAYMENT OVERVIEW</span>
            <span className="repayment-status">PAYMENT FLOW</span>
          </div>

          <div className="repayment-visual-content">
            <span className="repayment-caption">
              A CLEARER FINANCIAL JOURNEY
            </span>
            <h2>
              از بدهی تا
              <br />
              تسویه
            </h2>
            <p>
              کمک به کاربر برای فهمیدن اینکه چه مبلغی را، بابت چه تعهدی و در چه
              وضعیتی باید پرداخت کند.
            </p>
          </div>

          <div className="repayment-visual-bottom">
            <span>EWANO CREDIT</span>
            <span>↙</span>
          </div>
          <div className="repayment-decoration">₊</div>
        </div>

        <div className="repayment-principles">
          <div className="repayment-list-title">
            <span>DESIGN PRIORITIES</span>
            <span>اولویت‌های طراحی</span>
          </div>

          {principles.map((item) => (
            <article className="repayment-item" key={item.number}>
              <span className="repayment-item-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="repayment-item-arrow">↗</span>
            </article>
          ))}

          <div className="repayment-outcome">
            <span>DESIGN INTENT</span>
            <strong>کاهش ابهام و بهبود تجربه بازپرداخت</strong>
          </div>
        </div>
      </div>

      <footer className="repayment-footer">
        <span>13 / EWANO CASE STUDY</span>
        <span>REPAYMENT EXPERIENCE</span>
      </footer>
    </section>
  );
}
