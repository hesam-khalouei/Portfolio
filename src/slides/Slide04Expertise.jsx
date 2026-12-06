const expertiseAreas = [
  {
    number: '01',
    title: 'تفکر محصول',
    english: 'PRODUCT THINKING',
    description:
      'درک مسئله و شناخت نیازهای کاربر و کسب‌وکار؛ تبدیل مسئله‌ها به راهکارهایی که هم برای کاربر معنا دارند و هم برای محصول ارزش ایجاد می‌کنند.',
    skills: ['Problem Solving', 'Product Strategy', 'Business Alignment'],
    featured: true,
  },
  {
    number: '02',
    title: 'طراحی تجربه کاربری',
    english: 'UX DESIGN',
    description:
      'ساده‌سازی مسیرهای پیچیده و طراحی جریان‌هایی که کاربر را با کمترین ابهام به هدف می‌رسانند.',
    skills: ['User Flows', 'Information Architecture', 'UX Design'],
  },
  {
    number: '03',
    title: 'طراحی رابط و تعامل',
    english: 'UI & INTERACTION',
    description:
      'ساخت رابط‌های منسجم و قابل استفاده با توجه به جزئیات بصری، رفتار اجزا و کیفیت تعامل.',
    skills: ['Interaction Design', 'Visual Design', 'Prototyping'],
  },
  {
    number: '04',
    title: 'سیستم طراحی',
    english: 'DESIGN SYSTEMS',
    description:
      'ایجاد و توسعه زبان طراحی مشترک، کتابخانه اجزا و مستندات برای حفظ یکپارچگی تجربه محصول.',
    skills: ['Design Tokens', 'Component Libraries', 'Documentation'],
    featured: true,
  },
];

const tools = [
  'Figma',
  'Miro',
  'Maze',
  'Jira',
  'Notion',
  'ClickUp',
  'Webflow',
  'Zeplin',
];

export default function Slide04Expertise() {
  return (
    <section className="expertise-slide">
      <header className="expertise-header">
        <div className="expertise-heading">
          <div className="eyebrow">EXPERTISE · WHAT I DO</div>

          <h1 className="expertise-title">
            از شناخت مسئله
            <br />
            تا <span>ساخت تجربه</span>
          </h1>
        </div>

        <div className="expertise-intro">
          <span className="expertise-intro-index">MY APPROACH</span>
          <p>
            طراحی محصول برای من ترکیبی از تفکر، تجربه و اجراست؛ از فهمیدن مسئله
            تا ساخت راهکاری که بتوان آن را توسعه داد.
          </p>
        </div>
      </header>

      <div className="expertise-grid">
        {expertiseAreas.map((area) => (
          <article
            className={`expertise-item ${
              area.featured ? 'expertise-item--featured' : ''
            }`}
            key={area.number}
          >
            <div className="expertise-item-top">
              <span className="expertise-number">{area.number}</span>
              <span className="expertise-english">{area.english}</span>
            </div>

            <div className="expertise-item-content">
              <h2>{area.title}</h2>
              <p>{area.description}</p>
            </div>

            <div className="expertise-tags">
              {area.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <span className="expertise-watermark">{area.number}</span>
          </article>
        ))}
      </div>

      <footer className="expertise-footer">
        <div className="expertise-tools-heading">
          <span>TOOLS & WORKFLOW</span>
          <strong>ابزارهای کاری</strong>
        </div>

        <div className="expertise-tools">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </footer>
    </section>
  );
}
