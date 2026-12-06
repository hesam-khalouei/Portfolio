const impactMetrics = [
  {
    value: '۲,۰۰۰',
    label: 'فروشنده',
    description: 'فروشندگان جذب‌شده در شش ماه',
  },
  {
    value: '۵۰,۰۰۰',
    label: 'مشتری',
    description: 'مشتریان جذب‌شده در شش ماه',
  },
  {
    value: '۵۲٪',
    label: 'رشد سفارش‌ها',
    description: 'پس از راه‌اندازی سرویس مزایده',
    featured: true,
  },
];

export default function Slide24VardastImpact() {
  return (
    <section className="vardast-impact-slide">
      <header className="vardast-impact-header">
        <div>
          <div className="eyebrow">VARDAST CASE STUDY · BUSINESS IMPACT</div>

          <h1 className="vardast-impact-title">
            محصولی که از صفر
            <br />
            <span>به مقیاس رسید</span>
          </h1>

          <p className="vardast-impact-intro">
            در شش ماه نخست، پلتفرم از نقطه شروع به جامعه‌ای از فروشندگان و
            مشتریان رسید؛ با توسعه سرویس مزایده، مسیر تازه‌ای برای افزایش
            سفارش‌ها ایجاد شد.
          </p>
        </div>

        <div className="vardast-impact-index">
          <strong>03</strong>
          <span>BUSINESS IMPACT</span>
        </div>
      </header>

      <div className="vardast-impact-hero">
        <div className="vardast-impact-hero-image">
          <img
            src="/public/images/vardast/3.png"
            alt="نمای واقعی پلتفرم وردست"
            loading="lazy"
          />
        </div>

        <div className="vardast-impact-hero-note">
          <span>FROM ZERO TO SCALE</span>
          <strong>۶ ماه</strong>
          <p>برای شکل‌گیری و رشد اولیه پلتفرم</p>
        </div>
      </div>

      <div className="vardast-impact-metrics">
        {impactMetrics.map((metric, index) => (
          <article
            className={`vardast-impact-metric ${
              metric.featured ? 'is-featured' : ''
            }`}
            key={metric.label}>
            <span className="vardast-impact-metric-number">0{index + 1}</span>

            <strong>{metric.value}</strong>
            <h2>{metric.label}</h2>
            <p>{metric.description}</p>
          </article>
        ))}
      </div>

      <div className="vardast-impact-auction">
        <div>
          <span>PRODUCT INITIATIVE</span>
          <h2>راه‌اندازی سرویس مزایده</h2>
        </div>

        <p>
          ایجاد تمایز در تجربه پلتفرم نسبت به نمونه‌های مشابه بازار و کمک به
          افزایش تعداد سفارش‌ها.
        </p>

        <strong>+۵۲٪</strong>
      </div>

      <footer className="vardast-impact-footer">
        <span>VARDAST · PRODUCT GROWTH</span>
        <span>DESIGN MANAGEMENT · BUSINESS IMPACT</span>
      </footer>
    </section>
  );
}
