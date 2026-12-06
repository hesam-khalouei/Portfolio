const approachSteps = [
  {
    number: '01',
    title: 'شناخت ساختار محصول',
    description:
      'بررسی محصولات اعتباری، تفاوت شرایط و ارتباط هرکدام با سایر خدمات؛ برای درک بهتر کلیت تجربه.',
    tag: 'UNDERSTAND',
  },
  {
    number: '02',
    title: 'ساده‌سازی مسیرها',
    description:
      'بازنگری در مسیرهای اصلی کاربر و کم‌کردن پیچیدگی مراحل برای رسیدن به هدف هر فرایند.',
    tag: 'SIMPLIFY',
  },
  {
    number: '03',
    title: 'یکپارچه‌سازی تجربه',
    description:
      'توجه به ارتباط میان اعتبار، پرداخت و خدمات جانبی؛ به‌جای طراحی هر بخش به‌صورت مستقل.',
    tag: 'CONNECT',
  },
  {
    number: '04',
    title: 'بهبود مستمر',
    description:
      'توسعه و اصلاح تجربه در کنار پیشرفت محصول و نیازهای جدید کسب‌وکار.',
    tag: 'IMPROVE',
  },
];

export default function Slide07EwanoApproach() {
  return (
    <section className="approach-slide">
      <header className="approach-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · OUR APPROACH</div>

          <h1 className="approach-title">
            از شناخت مسئله
            <br />
            <span>تا ساخت تجربه‌ای ساده‌تر</span>
          </h1>
        </div>

        <div className="approach-side-note">
          <span className="approach-side-note-line" />
          <p>رویکرد من در طراحی تجربه محصولات اعتباری اوانو</p>
        </div>
      </header>

      <div className="approach-intro">
        <div className="approach-intro-symbol">↙</div>

        <div className="approach-intro-content">
          <span>DESIGN PRINCIPLES</span>
          <p>
            به‌جای نگاه جداگانه به هر قابلیت، تلاش کردم تجربه محصول را به‌عنوان
            مجموعه‌ای از مسیرهای مرتبط ببینم؛ مسیری که باید برای کاربر قابل فهم
            و برای کسب‌وکار قابل توسعه باشد.
          </p>
        </div>
      </div>

      <div className="approach-steps">
        {approachSteps.map((step, index) => (
          <article className="approach-step" key={step.number}>
            <div className="approach-step-top">
              <span className="approach-step-number">{step.number}</span>
              <span className="approach-step-tag">{step.tag}</span>
            </div>

            <div className="approach-step-body">
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </div>

            <div className="approach-step-bottom">
              <span className="approach-step-progress">
                <span style={{ width: `${((index + 1) / 4) * 100}%` }} />
              </span>
              <span>{`0${index + 1} / 04`}</span>
            </div>
          </article>
        ))}
      </div>

      <footer className="approach-footer">
        <span>EWANO · PRODUCT DESIGN APPROACH</span>
        <span>FROM COMPLEXITY TO CLARITY</span>
      </footer>
    </section>
  );
}
