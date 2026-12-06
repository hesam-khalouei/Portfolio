const challenges = [
  {
    number: '01',
    title: 'تنوع محصولات اعتباری',
    description:
      'هر محصول اعتبار، شرایط و مسیر استفاده متفاوتی دارد. کاربر باید بتواند تفاوت‌ها را بفهمد و مسیر مناسب خود را پیدا کند.',
    label: 'CREDIT VARIATIONS',
    keyword: 'PRODUCTS',
  },
  {
    number: '02',
    title: 'پیچیدگی فرایندها',
    description:
      'فعال‌سازی اعتبار، مدیریت آن و استفاده از خدمات مرتبط، بخش‌های مختلفی از یک تجربه هستند که باید برای کاربر قابل فهم باشند.',
    label: 'COMPLEX JOURNEYS',
    keyword: 'JOURNEYS',
  },
  {
    number: '03',
    title: 'اتصال خدمات مختلف',
    description:
      'اعتبار، پرداخت، قبوض و سایر خدمات باید در کنار یکدیگر تجربه‌ای منسجم و قابل دنبال‌کردن ایجاد کنند.',
    label: 'CONNECTED SERVICES',
    keyword: 'ECOSYSTEM',
  },
];

export default function Slide06EwanoChallenge() {
  return (
    <section className="challenge-slide">
      <header className="challenge-header">
        <div className="challenge-heading">
          <div className="eyebrow">EWANO CASE STUDY · THE CHALLENGE</div>

          <h1 className="challenge-title">
            مسئله فقط طراحی رابط نبود؛
            <br />
            <span>ساختن یک تجربه منسجم بود.</span>
          </h1>
        </div>

        <div className="challenge-index">
          <span>01</span>
          <small>THE PROBLEM</small>
        </div>
      </header>

      <div className="challenge-statement">
        <div className="challenge-statement-top">
          <span>THE CORE DESIGN QUESTION</span>
          <span>DESIGN CHALLENGE / 01</span>
        </div>

        <p>
          چطور می‌توان تجربه استفاده از محصولات اعتباری و خدمات متنوع را برای
          کاربر ساده، قابل فهم و یکپارچه کرد؟
        </p>

        <div className="challenge-statement-bottom">
          <span>SIMPLIFY</span>
          <span className="challenge-statement-line" />
          <span>CONNECT</span>
          <span className="challenge-statement-line" />
          <span>CLARIFY</span>
        </div>

        <span className="challenge-statement-mark" aria-hidden="true">
          ?
        </span>
      </div>

      <div className="challenge-section-heading">
        <div>
          <span>THREE KEY CHALLENGES</span>
          <h2>سه مسئله در تجربه محصول</h2>
        </div>

        <p>
          نقاطی که در شکل‌دادن به تجربه محصولات و خدمات باید به آن‌ها توجه
          می‌شد.
        </p>
      </div>

      <div className="challenge-list">
        {challenges.map((item) => (
          <article className="challenge-item" key={item.number}>
            <div className="challenge-item-top">
              <span className="challenge-item-number">{item.number}</span>
              <span className="challenge-item-label">{item.label}</span>
            </div>

            <div className="challenge-item-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

            <div className="challenge-item-bottom">
              <span>{item.keyword}</span>
              <span className="challenge-item-arrow">↙</span>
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
