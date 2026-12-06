const expertiseAreas = [
  {
    number: '01',
    english: 'PRODUCT THINKING',
    title: 'تفکر محصول',
    description:
      'نگاه به طراحی در بستر اهداف محصول و کسب‌وکار؛ فراتر رفتن از درخواست اولیه و تمرکز بر مسئله‌ای که باید حل شود.',
    keywords: ['Problem Framing', 'Product Value', 'Business Alignment'],
    className: 'expertise-card--product',
  },
  {
    number: '02',
    english: 'UX STRATEGY',
    title: 'استراتژی تجربه کاربری',
    description:
      'تبدیل شناخت مسئله و نیازهای کاربر به مسیر تجربه‌ای روشن، هدفمند و هماهنگ با جهت‌گیری محصول.',
    keywords: ['UX Strategy', 'User Journey', 'Experience Design'],
    className: 'expertise-card--strategy',
  },
  {
    number: '03',
    english: 'INTERACTION DESIGN',
    title: 'طراحی تعامل',
    description:
      'طراحی جریان‌ها و رفتارهای محصول با تمرکز بر وضوح، پیوستگی و کاهش پیچیدگی در تعامل کاربر.',
    keywords: ['User Flow', 'Interaction Patterns', 'Prototyping'],
    className: 'expertise-card--interaction',
  },
  {
    number: '04',
    english: 'DESIGN SYSTEMS',
    title: 'سیستم طراحی',
    description:
      'ساخت و توسعه زبان طراحی مشترک و اجزای قابل استفاده مجدد برای ایجاد تجربه‌ای منسجم در محصول.',
    keywords: ['Design Tokens', 'Component Library', 'Documentation'],
    className: 'expertise-card--system',
  },
  {
    number: '05',
    english: 'DESIGN LEADERSHIP',
    title: 'رهبری طراحی',
    description:
      'هدایت فعالیت‌های طراحی، هم‌راستا کردن تصمیم‌ها و ایجاد ارتباط مؤثر میان طراحی، محصول و کسب‌وکار.',
    keywords: ['Team Leadership', 'Design Direction', 'Collaboration'],
    className: 'expertise-card--leadership',
  },
];

export default function Slide04Expertise() {
  return (
    <section className="expertise-slide" aria-labelledby="expertise-title">
      <header className="expertise-header">
        <div className="expertise-heading">
          <div className="expertise-eyebrow">
            <span className="expertise-eyebrow-dot" />
            <span>EXPERTISE / CAPABILITIES</span>
          </div>

          <h1 className="expertise-title" id="expertise-title">
            از نگاه محصول
            <br />
            تا <span>هدایت طراحی</span>
          </h1>
        </div>

        <div className="expertise-intro">
          <span className="expertise-intro-label">MY DESIGN PRACTICE</span>
          <p>
            طراحی محصول برای من فقط ساخت رابط نیست؛ ترکیبی از تفکر محصول،
            استراتژی تجربه، طراحی جزئیات و هدایت مسیر طراحی است.
          </p>
        </div>
      </header>

      <div className="expertise-section-heading">
        <h2>حوزه‌های تخصصی</h2>
        <span>۵ حوزه مکمل در فرایند طراحی محصول</span>
      </div>

      <div className="expertise-grid">
        {expertiseAreas.map((area) => (
          <article
            className={`expertise-card ${area.className}`}
            key={area.number}>
            <div className="expertise-card-top">
              <span className="expertise-card-number">{area.number}</span>
              <span className="expertise-card-english">{area.english}</span>
            </div>

            <div className="expertise-card-body">
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>

            <div className="expertise-card-keywords">
              {area.keywords.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>

            <span className="expertise-card-watermark" aria-hidden="true">
              {area.number}
            </span>
          </article>
        ))}
      </div>

      <footer className="expertise-footer">
        <div className="expertise-footer-mark">
          <span />
          <span />
          <span />
        </div>

        <p>
          <strong>یک رویکرد یکپارچه</strong>
          <span>
            از تعریف مسئله تا طراحی تجربه و همراهی با مسیر توسعه محصول
          </span>
        </p>

        <span className="expertise-footer-index">01 — 05</span>
      </footer>
    </section>
  );
}
