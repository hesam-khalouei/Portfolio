const expertiseAreas = [
  {
    number: '01',
    title: 'تفکر محصول',
    english: 'PRODUCT THINKING',
    description:
      'درک مسئله، شناخت نیازهای کاربر و کسب‌وکار و تبدیل آن‌ها به راهکارهای معنادار.',
    skills: ['Problem Solving', 'Product Strategy', 'Business Alignment'],
    size: 'large',
  },
  {
    number: '02',
    title: 'طراحی تجربه کاربری',
    english: 'UX DESIGN',
    description:
      'ساخت تجربه‌هایی روشن و قابل فهم برای جریان‌های پیچیده و سناریوهای متنوع کاربری.',
    skills: ['User Flows', 'Information Architecture', 'UX Design'],
    size: 'normal',
  },
  {
    number: '03',
    title: 'طراحی رابط و تعامل',
    english: 'UI & INTERACTION',
    description:
      'طراحی رابط‌های دقیق و منسجم با تمرکز بر رفتار اجزا و جزئیات تعامل.',
    skills: ['Interaction Design', 'Visual Design', 'Prototyping'],
    size: 'normal',
  },
  {
    number: '04',
    title: 'سیستم طراحی',
    english: 'DESIGN SYSTEMS',
    description:
      'ایجاد و توسعه زبان طراحی مشترک برای افزایش یکپارچگی و سرعت توسعه محصول.',
    skills: ['Design Tokens', 'Component Libraries', 'Documentation'],
    size: 'large',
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
        <div>
          <div className="eyebrow">EXPERTISE · WHAT I DO</div>

          <h1 className="expertise-title">
            مهارت‌هایی برای
            <span> ساخت محصول بهتر</span>
          </h1>
        </div>

        <p className="expertise-intro">
          از شناخت مسئله تا طراحی راهکار؛ توانمندی‌هایم را در چهار حوزه اصلی به
          کار می‌گیرم.
        </p>
      </header>

      <div className="expertise-grid">
        {expertiseAreas.map((area) => (
          <article
            className={`expertise-item expertise-item--${area.size}`}
            key={area.number}>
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
          </article>
        ))}
      </div>

      <footer className="expertise-footer">
        <div className="expertise-tools-heading">
          <span>TOOLS I WORK WITH</span>
          <span>ابزارهای کاری</span>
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
