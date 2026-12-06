const activationSteps = [
  {
    number: '01',
    title: 'آشنایی با اعتبار',
    description: 'نمایش اطلاعات اولیه و معرفی امکان دریافت اعتبار.',
    image: '/images/ewano/activation/step-01-intro.webp',
    alt: 'صفحه معرفی اعتبار در اپلیکیشن اوانو',
  },
  {
    number: '02',
    title: 'بررسی شرایط',
    description: 'مشاهده اطلاعات و شرایط مرتبط با دریافت اعتبار.',
    image: '/images/ewano/activation/step-02-conditions.webp',
    alt: 'صفحه شرایط دریافت اعتبار در اوانو',
  },
  {
    number: '03',
    title: 'فعال‌سازی اعتبار',
    description: 'نمایش بخشی از تجربه مربوط به فعال‌سازی اعتبار.',
    image: '/images/ewano/activation/step-03-activation.webp',
    alt: 'صفحه فعال‌سازی اعتبار در اوانو',
  },
  {
    number: '04',
    title: 'دسترسی به اعتبار',
    description: 'نمایش وضعیت اعتبار پس از طی فرایند فعال‌سازی.',
    image: '/images/ewano/activation/step-04-result.webp',
    alt: 'صفحه وضعیت اعتبار فعال‌شده در اوانو',
  },
];

export default function Slide09EwanoActivation() {
  return (
    <section className="activation-slide">
      <header className="activation-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · CREDIT ACTIVATION</div>

          <h1 className="activation-title">
            مسیر فعال‌سازی اعتبار
            <br />
            <span>از شروع تا دسترسی</span>
          </h1>

          <p className="activation-intro">
            نمایش مرحله‌به‌مرحله تجربه فعال‌سازی اعتبار در محصول اوانو.
          </p>
        </div>

        <div className="activation-index">
          <strong>01</strong>
          <span>USER JOURNEY</span>
        </div>
      </header>

      <div className="activation-flow-heading">
        <span>ACTIVATION JOURNEY</span>
        <span>ILLUSTRATIVE FLOW</span>
      </div>

      <div className="activation-flow">
        {activationSteps.map((step, index) => (
          <article className="activation-step" key={step.number}>
            <div className="activation-step-top">
              <span className="activation-step-number">{step.number}</span>

              {index !== activationSteps.length - 1 && (
                <span className="activation-step-connector">
                  <span />
                  <span>←</span>
                </span>
              )}
            </div>

            <div className="activation-step-image">
              <img src={step.image} alt={step.alt} loading="lazy" />
            </div>

            <div className="activation-step-copy">
              <h2>{step.title}</h2>
              <p>{step.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="activation-note">
        <span className="activation-note-icon">i</span>
        <p>
          این چیدمان، نمای شماتیک مسیر است. ترتیب و محتوای مراحل باید با
          اسکرین‌شات‌ها و فرایند واقعی محصول نهایی تطبیق داده شود.
        </p>
      </div>

      <footer className="activation-footer">
        <span>EWANO · CREDIT ACTIVATION</span>
        <span>USER JOURNEY / 01</span>
      </footer>
    </section>
  );
}
