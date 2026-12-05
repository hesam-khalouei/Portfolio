const challenges = [
  {
    number: '01',
    title: 'تنوع محصولات اعتباری',
    description:
      'کاربران با انواع اعتبار و شرایط متفاوت مواجه‌اند؛ هرکدام با مسیر فعال‌سازی و استفاده مخصوص به خود.',
    label: 'CREDIT VARIATIONS',
  },
  {
    number: '02',
    title: 'پیچیدگی فرایندها',
    description:
      'فعال‌سازی اعتبار، مدیریت آن و استفاده از خدمات مرتبط، نیازمند تجربه‌ای پیوسته و قابل فهم است.',
    label: 'COMPLEX JOURNEYS',
  },
  {
    number: '03',
    title: 'اتصال خدمات مختلف',
    description:
      'اعتبار، پرداخت، قبوض و سایر خدمات باید در یک تجربه منسجم در کنار یکدیگر قرار بگیرند.',
    label: 'CONNECTED SERVICES',
  },
];

export default function Slide06EwanoChallenge() {
  return (
    <section className="challenge-slide">
      <header className="challenge-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · THE CHALLENGE</div>

          <h1 className="challenge-title">
            مسئله فقط طراحی یک رابط نبود؛
            <span> ساختن یک تجربه منسجم بود.</span>
          </h1>
        </div>

        <div className="challenge-index">
          <span>01</span>
          <small>THE PROBLEM</small>
        </div>
      </header>

      <div className="challenge-statement">
        <span className="challenge-statement-mark">“</span>
        <p>
          چطور می‌توان تجربه استفاده از محصولات اعتباری و خدمات متنوع را برای
          کاربر ساده، قابل فهم و یکپارچه کرد؟
        </p>
        <span className="challenge-statement-caption">
          THE CORE DESIGN QUESTION
        </span>
      </div>

      <div className="challenge-list">
        {challenges.map((item) => (
          <article className="challenge-item" key={item.number}>
            <div className="challenge-item-number">{item.number}</div>

            <div className="challenge-item-content">
              <span>{item.label}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>

            <div className="challenge-item-arrow" aria-hidden="true">
              ↙
            </div>
          </article>
        ))}
      </div>

      <footer className="challenge-footer">
        <span>EWANO · PRODUCT EXPERIENCE</span>
        <span>UNDERSTAND THE PROBLEM BEFORE DESIGNING THE SOLUTION</span>
      </footer>
    </section>
  );
}
