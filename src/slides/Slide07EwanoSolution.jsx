const solutionFocus = [
  {
    number: '01',
    title: 'کوتاه‌تر کردن مسیر',
    description: 'کاهش طول فرایند فعال‌سازی اعتبار ۶ قسطه.',
  },
  {
    number: '02',
    title: 'تمرکز بر اقدام اصلی',
    description: 'ساده‌تر کردن مسیر رسیدن کاربر به فعال‌سازی اعتبار.',
  },
  {
    number: '03',
    title: 'بهبود تجربه شروع استفاده',
    description: 'توجه به تجربه کاربر در نقطه ورود به محصول اعتباری.',
  },
];

export default function Slide07EwanoSolution() {
  return (
    <section className="ewano-solution" aria-labelledby="ewano-solution-title">
      <header className="ewano-solution-header">
        <div>
          <div className="ewano-solution-eyebrow">
            <span />
            EWANO / DESIGN APPROACH
          </div>

          <h1 id="ewano-solution-title">
            ساده‌سازی مسیر
            <br />
            <span>فعال‌سازی اعتبار</span>
          </h1>
        </div>

        <div className="ewano-solution-counter">
          <strong>03</strong>
          <span>DESIGN PROCESS</span>
        </div>
      </header>

      <div className="ewano-solution-main">
        <div className="ewano-solution-copy">
          <span className="ewano-solution-kicker">FOCUS AREA / 01</span>

          <h2>فعال‌سازی اعتبار ۶ قسطه</h2>

          <p>
            یکی از تمرکزهای طراحی، کوتاه‌تر کردن مسیر فعال‌سازی اعتبار بود؛ تا
            کاربر با فرایندی ساده‌تر به امکان استفاده از اعتبار برسد.
          </p>

          <div className="ewano-solution-divider" />

          <div className="ewano-solution-focus-heading">
            <span>DESIGN FOCUS</span>
            <span>ملاحظات راهکار</span>
          </div>

          <div className="ewano-solution-focus-list">
            {solutionFocus.map((item) => (
              <div className="ewano-solution-focus-item" key={item.number}>
                <span className="ewano-solution-focus-number">
                  {item.number}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ewano-solution-visual">
          <div className="ewano-solution-visual-heading">
            <span>PRODUCT EXPERIENCE</span>
            <span>REAL APP SCREENS</span>
          </div>

          <div className="ewano-solution-screens">
            <figure className="ewano-solution-screen ewano-solution-screen--back">
              <img
                src="/images/ewano/activation.png"
                alt="اسکرین‌شات واقعی از مسیر فعال‌سازی اعتبار در اوانو"
              />
              <figcaption>
                <span>01</span>
                مسیر فعال‌سازی
              </figcaption>
            </figure>

            <figure className="ewano-solution-screen ewano-solution-screen--front">
              <img
                src="/images/ewano/activated01.png"
                alt="اسکرین‌شات واقعی از تجربه اعتبار فعال‌شده در اوانو"
              />
              <figcaption>
                <span>02</span>
                تجربه اعتبار
              </figcaption>
            </figure>
          </div>

          <div className="ewano-solution-visual-foot">
            <span>EWANO</span>
            <span>6-INSTALLMENT CREDIT</span>
          </div>
        </div>
      </div>

      <footer className="ewano-solution-result">
        <div className="ewano-solution-result-label">
          <span className="ewano-solution-result-dot" />
          <span>PRODUCT OUTCOME</span>
        </div>

        <div className="ewano-solution-result-value">
          <strong>۲۷٪</strong>
          <span>رشد تخصیص اعتبار</span>
        </div>

        <p>پس از کوتاه‌تر شدن مسیر فعال‌سازی اعتبار ۶ قسطه</p>

        <span className="ewano-solution-result-note">
          CREDIT ALLOCATION GROWTH
        </span>
      </footer>
    </section>
  );
}
