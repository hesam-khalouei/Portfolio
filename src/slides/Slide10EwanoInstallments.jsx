const repaymentHighlights = [
  {
    number: '01',
    title: 'مشاهده وضعیت اقساط',
    description: 'امکان درک وضعیت بازپرداخت و اقساط پیش‌رو.',
  },
  {
    number: '02',
    title: 'دسترسی به پرداخت',
    description: 'دسترسی روشن‌تر به مسیر پرداخت اقساط.',
  },
  {
    number: '03',
    title: 'پیگیری بازپرداخت',
    description: 'نمایش اطلاعات موردنیاز برای دنبال‌کردن وضعیت پرداخت.',
  },
];

export default function Slide10EwanoInstallments() {
  return (
    <section className="installments-slide">
      <header className="installments-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · REPAYMENT EXPERIENCE</div>

          <h1 className="installments-title">
            تجربه اعتبار،
            <br />
            <span>با بازپرداخت کامل می‌شود.</span>
          </h1>

          <p className="installments-intro">
            طراحی تجربه بازپرداخت؛ از مشاهده وضعیت اقساط تا دسترسی به پرداخت.
          </p>
        </div>

        <div className="installments-index">
          <strong>02</strong>
          <span>REPAYMENT</span>
        </div>
      </header>

      <div className="installments-main">
        <div className="installments-visual">
          <div className="installments-visual-heading">
            <span>PRODUCT SCREEN</span>
            <span>EWANO CREDIT</span>
          </div>

          <div className="installments-image">
            <img
              src="/images/ewano/repayment/repayment-overview.webp"
              alt="نمای رابط کاربری مدیریت و بازپرداخت اقساط اوانو"
              loading="lazy"
            />
          </div>

          <div className="installments-image-caption">
            <span>REPAYMENT INTERFACE</span>
            <span>01 / PRODUCT SCREEN</span>
          </div>
        </div>

        <div className="installments-content">
          <div className="installments-content-heading">
            <span>EXPERIENCE FOCUS</span>
            <h2>سه بخش مهم در تجربه بازپرداخت</h2>
          </div>

          <div className="installments-highlights">
            {repaymentHighlights.map((item) => (
              <article className="installments-highlight" key={item.number}>
                <span className="installments-highlight-number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="installments-highlight-arrow">↙</span>
              </article>
            ))}
          </div>

          <div className="installments-outcome">
            <span>PRODUCT OUTCOME</span>
            <p>بهبود تجربه بازپرداخت و کاهش نرخ تأخیر در پرداخت اقساط.</p>
          </div>
        </div>
      </div>

      <footer className="installments-footer">
        <span>EWANO · REPAYMENT EXPERIENCE</span>
        <span>MAKING REPAYMENT EASIER TO FOLLOW</span>
      </footer>
    </section>
  );
}
