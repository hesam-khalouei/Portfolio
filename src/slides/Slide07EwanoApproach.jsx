const approachSteps = [
  {
    number: '01',
    title: 'شناخت ساختار محصول',
    english: 'UNDERSTAND',
    description:
      'بررسی محصولات اعتباری، خدمات موجود و ارتباط میان بخش‌های مختلف تجربه.',
    output: 'Product Structure',
  },
  {
    number: '02',
    title: 'ساده‌سازی مسیرها',
    english: 'SIMPLIFY',
    description:
      'تمرکز بر شفافیت مراحل، کاهش پیچیدگی تعامل و قابل‌فهم کردن تصمیم‌های کاربر.',
    output: 'User Journeys',
  },
  {
    number: '03',
    title: 'یکپارچگی تجربه',
    english: 'CONNECT',
    description:
      'ایجاد هماهنگی میان فعال‌سازی اعتبار، مدیریت آن و استفاده از خدمات.',
    output: 'Consistent Experience',
  },
  {
    number: '04',
    title: 'بهبود مستمر',
    english: 'IMPROVE',
    description:
      'بازنگری و بهینه‌سازی جریان‌های کلیدی بر اساس نیاز محصول و عملکرد تجربه.',
    output: 'Continuous Iteration',
  },
];

export default function Slide07EwanoApproach() {
  return (
    <section className="approach-slide">
      <header className="approach-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · DESIGN APPROACH</div>

          <h1 className="approach-title">
            از پیچیدگی
            <span> تا تجربه‌ای منسجم</span>
          </h1>
        </div>

        <p className="approach-intro">
          رویکرد طراحی بر این اساس شکل گرفت که کاربر بتواند بدون سردرگمی، مسیر
          خود را در میان محصولات و خدمات مختلف پیدا کند.
        </p>
      </header>

      <div className="approach-visual">
        <div className="approach-visual-top">
          <span>DESIGN FRAMEWORK</span>
          <span>EWANO / PRODUCT EXPERIENCE</span>
        </div>

        <div className="approach-flow">
          {approachSteps.map((step, index) => (
            <article className="approach-step" key={step.number}>
              <div className="approach-step-top">
                <span className="approach-step-number">{step.number}</span>
                <span className="approach-step-english">{step.english}</span>
              </div>

              <div className="approach-step-body">
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </div>

              <div className="approach-step-output">
                <span>FOCUS</span>
                <strong>{step.output}</strong>
              </div>

              {index !== approachSteps.length - 1 && (
                <span className="approach-connector" aria-hidden="true">
                  ←
                </span>
              )}
            </article>
          ))}
        </div>

        <div className="approach-visual-bottom">
          <span>USER NEEDS</span>
          <span className="approach-bottom-line" />
          <strong>BETTER PRODUCT EXPERIENCE</strong>
        </div>
      </div>

      <footer className="approach-footer">
        <div>
          <span className="approach-footer-mark" />
          <p>
            هدف نهایی، طراحی صرفاً زیباتر نبود؛ بلکه ساخت تجربه‌ای قابل فهم‌تر و
            کاربردی‌تر بود.
          </p>
        </div>

        <span>THINK · SIMPLIFY · CONNECT · IMPROVE</span>
      </footer>
    </section>
  );
}
