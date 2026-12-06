const results = [
  {
    value: '۲۷٪',
    title: 'رشد تخصیص اعتبار',
    description: 'پس از کوتاه‌تر شدن فرایند فعال‌سازی اعتبار ۶ قسطه.',
    type: 'GROWTH',
    featured: true,
  },
  {
    value: '۸ همت',
    title: 'اعتبار تخصیص‌یافته',
    description: 'میزان اعتبار تخصیص‌یافته در محصول اعتبار ۶ قسطه.',
    type: 'ALLOCATED CREDIT',
  },
  {
    value: '۳ همت',
    title: 'اعتبار مصرف‌شده',
    description: 'میزان اعتبار استفاده‌شده توسط کاربران در همین محصول.',
    type: 'USED CREDIT',
  },
];

export default function Slide11EwanoResults() {
  return (
    <section className="ewano-results-slide">
      <header className="ewano-results-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · OUTCOMES</div>

          <h1 className="ewano-results-title">
            طراحی در نهایت باید
            <br />
            <span>اثر قابل اندازه‌گیری داشته باشد.</span>
          </h1>

          <p className="ewano-results-intro">
            بخشی از نتایج حاصل از بهبود تجربه اعتبار ۶ قسطه اوانو.
          </p>
        </div>

        <div className="ewano-results-index">
          <strong>03</strong>
          <span>MEASURABLE IMPACT</span>
        </div>
      </header>

      <div className="ewano-results-main">
        <div className="ewano-results-metrics">
          {results.map((result) => (
            <article
              className={`ewano-result-metric ${
                result.featured ? 'ewano-result-featured' : ''
              }`}
              key={result.type}
            >
              <div className="ewano-result-top">
                <span>{result.type}</span>
                <span className="ewano-result-dot" />
              </div>

              <div className="ewano-result-value">{result.value}</div>

              <h2>{result.title}</h2>
              <p>{result.description}</p>

              <div className="ewano-result-bottom">
                <span>EWANO · 6 INSTALLMENTS</span>
                <span>↙</span>
              </div>
            </article>
          ))}
        </div>

        <div className="ewano-results-visual">
          <div className="ewano-results-visual-heading">
            <span>PRODUCT EXPERIENCE</span>
            <span>REAL INTERFACE</span>
          </div>

          <div className="ewano-results-image">
            <img
              src="/images/ewano/results/credit-results.webp"
              alt="تصویر واقعی از تجربه اعتبار ۶ قسطه اوانو"
              loading="lazy"
            />
          </div>

          <div className="ewano-results-image-caption">
            <span>6-INSTALLMENT CREDIT</span>
            <span>PRODUCT SCREEN</span>
          </div>
        </div>
      </div>

      <div className="ewano-results-footnote">
        <span className="ewano-results-footnote-mark">i</span>
        <p>
          آمار تخصیص و مصرف اعتبار مربوط به محصول اعتبار ۶ قسطه است. رشد ۲۷
          درصدی نیز به بهبود فرایند فعال‌سازی همین محصول مربوط می‌شود.
        </p>
      </div>

      <footer className="ewano-results-footer">
        <span>EWANO · PRODUCT DESIGN IMPACT</span>
        <span>FROM DESIGN IMPROVEMENTS TO BUSINESS RESULTS</span>
      </footer>
    </section>
  );
}
