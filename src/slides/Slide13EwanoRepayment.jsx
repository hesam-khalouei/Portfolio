const repaymentSteps = [
  {
    number: '01',
    title: 'مشاهده وضعیت بازپرداخت',
    description: 'دسترسی به اطلاعات مربوط به وضعیت بازپرداخت اعتبار.',
  },
  {
    number: '02',
    title: 'درک مبلغ و زمان پرداخت',
    description: 'ارائه اطلاعات پرداخت به شکلی روشن و قابل پیگیری.',
  },
  {
    number: '03',
    title: 'اقدام برای تسویه',
    description: 'ساده‌تر کردن مسیر دسترسی به فرایند پرداخت.',
  },
];

export default function Slide13EwanoRepayment() {
  return (
    <section className="ewano-repayment-slide">
      <header className="ewano-repayment-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · REPAYMENT EXPERIENCE</div>

          <h1 className="ewano-repayment-title">
            تجربه اعتبار،
            <br />
            <span>با بازپرداخت کامل می‌شود.</span>
          </h1>

          <p className="ewano-repayment-intro">
            بازطراحی تجربه بازپرداخت با هدف شفاف‌تر شدن اطلاعات و ساده‌تر شدن
            مسیر پرداخت.
          </p>
        </div>

        <div className="ewano-repayment-index">
          <strong>05</strong>
          <span>REPAYMENT UX</span>
        </div>
      </header>

      <div className="ewano-repayment-main">
        <div className="ewano-repayment-visual">
          <div className="ewano-repayment-visual-heading">
            <span>PRODUCT EXPERIENCE</span>
            <span>REPAYMENT FLOW</span>
          </div>

          <div className="ewano-repayment-image">
            <img
              src="/images/ewano/repayment/repayment-overview.webp"
              alt="نمای واقعی تجربه بازپرداخت اعتبار در اپلیکیشن اوانو"
              loading="lazy"
            />
          </div>

          <div className="ewano-repayment-image-caption">
            نمایی از طراحی تجربه بازپرداخت
          </div>
        </div>

        <div className="ewano-repayment-details">
          <div className="ewano-repayment-section-heading">
            <span>DESIGN FOCUS</span>
            <h2>تمرکز روی سه بخش از تجربه</h2>
          </div>

          <div className="ewano-repayment-steps">
            {repaymentSteps.map((step) => (
              <article className="ewano-repayment-step" key={step.number}>
                <span className="ewano-repayment-step-number">
                  {step.number}
                </span>

                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ewano-repayment-outcome">
            <span>PRODUCT OUTCOME</span>
            <strong>کاهش معوقات بازپرداخت</strong>
            <p>بهبود تجربه بازپرداخت به کاهش تأخیر در پرداخت اقساط کمک کرد.</p>
          </div>
        </div>
      </div>

      <footer className="ewano-repayment-footer">
        <span>EWANO · CREDIT REPAYMENT</span>
        <span>FROM CREDIT ACTIVATION TO REPAYMENT</span>
      </footer>
    </section>
  );
}
