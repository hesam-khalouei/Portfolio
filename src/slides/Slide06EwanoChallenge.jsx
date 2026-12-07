const designChallenges = [
  {
    number: '01',
    title: 'تنوع محصولات اعتباری',
    description:
      'محصولات اعتباری با شرایط و کاربردهای متفاوت؛ تجربه‌ای که باید تفاوت مسیرها را برای کاربر روشن کند.',
    tag: 'CREDIT PRODUCTS',
    visual: '01',
  },
  {
    number: '02',
    title: 'پیچیدگی مسیر استفاده',
    description:
      'از فعال‌سازی تا مدیریت و بازپرداخت؛ بخش‌های مختلف تجربه باید قابل فهم و قابل دنبال‌کردن باشند.',
    tag: 'USER JOURNEYS',
    visual: '02',
  },
  {
    number: '03',
    title: 'پیوستگی خدمات',
    description:
      'اعتبار، پرداخت و قبوض در کنار هم قرار می‌گیرند؛ بدون اینکه تجربه کاربر پراکنده و گسسته شود.',
    tag: 'CONNECTED SERVICES',
    visual: '03',
  },
];

export default function Slide06EwanoChallenge() {
  return (
    <section
      className="ewano-challenge"
      aria-labelledby="ewano-challenge-title"
    >
      <header className="ewano-challenge-header">
        <div>
          <div className="ewano-challenge-eyebrow">
            <span />
            EWANO / DESIGN CHALLENGE
          </div>

          <h1 id="ewano-challenge-title">
            چالش طراحی،
            <br />
            <span>ساختن تجربه‌ای منسجم</span>
          </h1>
        </div>

        <div className="ewano-challenge-side-note">
          <span>02 / 04</span>
          <p>DESIGN CONTEXT</p>
        </div>
      </header>

      <div className="ewano-challenge-feature">
        <div className="ewano-challenge-feature-copy">
          <span className="ewano-challenge-feature-kicker">
            THE DESIGN QUESTION
          </span>

          <h2>
            چطور می‌توان تجربه استفاده از محصولات اعتباری و خدمات متنوع را
            ساده‌تر و قابل‌فهم‌تر کرد؟
          </h2>

          <p>
            تمرکز طراحی بر روشن‌کردن مسیرهای استفاده، قابل‌درک کردن تفاوت
            محصولات و ایجاد پیوستگی میان خدمات مختلف بود.
          </p>

          <div className="ewano-challenge-principles">
            <span>SIMPLIFY</span>
            <i />
            <span>CLARIFY</span>
            <i />
            <span>CONNECT</span>
          </div>
        </div>

        <div className="ewano-challenge-feature-visual">
          <div className="ewano-challenge-image-frame">
            <img
              src="/images/ewano/activation.png"
              alt="نمایی از تجربه واقعی فعال‌سازی اعتبار در اپلیکیشن اوانو"
            />
          </div>

          <div className="ewano-challenge-image-label">
            <span>PRODUCT SCREEN</span>
            <span>EWANO APP</span>
          </div>

          <span className="ewano-challenge-visual-orbit" />
        </div>

        <span className="ewano-challenge-feature-index" aria-hidden="true">
          ?
        </span>
      </div>

      <div className="ewano-challenge-list-heading">
        <div>
          <span>DESIGN CONSIDERATIONS</span>
          <h2>سه محور اصلی در طراحی تجربه</h2>
        </div>

        <p>
          ملاحظاتی که در طراحی محصولات و خدمات اوانو باید در کنار هم دیده
          می‌شدند.
        </p>
      </div>

      <div className="ewano-challenge-grid">
        {designChallenges.map((item) => (
          <article className="ewano-challenge-card" key={item.number}>
            <div className="ewano-challenge-card-top">
              <span className="ewano-challenge-card-number">{item.number}</span>
              <span className="ewano-challenge-card-tag">{item.tag}</span>
            </div>

            <div className="ewano-challenge-card-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

            <div className="ewano-challenge-card-bottom">
              <span>EWANO / EXPERIENCE</span>
              <span className="ewano-challenge-card-symbol">{item.visual}</span>
            </div>
          </article>
        ))}
      </div>

      <footer className="ewano-challenge-footer">
        <span>PRODUCT DESIGN</span>
        <span>FROM PRODUCT COMPLEXITY TO CLEARER EXPERIENCES</span>
      </footer>
    </section>
  );
}
