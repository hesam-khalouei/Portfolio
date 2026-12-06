const shipitoHighlights = [
  {
    number: '01',
    title: 'بازطراحی تجربه',
    description: 'بازنگری در ساختار و تجربه کار با سرویس Shipito.',
  },
  {
    number: '02',
    title: 'مدیریت مرسولات',
    description: 'طراحی تجربه مدیریت اطلاعات مرسوله‌ها و پیگیری آن‌ها.',
  },
  {
    number: '03',
    title: 'بازگشت به چرخه استفاده',
    description: 'بازطراحی با هدف برگرداندن سرویس به جریان استفاده کاربران.',
  },
];

export default function Slide17PostexShipito() {
  return (
    <section className="postex-shipito-slide">
      <header className="postex-shipito-header">
        <div>
          <div className="eyebrow">POSTEX CASE STUDY · SHIPITO</div>

          <h1 className="postex-shipito-title">
            یک سرویس متوقف‌شده،
            <br />
            <span>با تجربه‌ای دوباره</span>
          </h1>

          <p className="postex-shipito-intro">
            بازطراحی Shipito برای بازگرداندن سرویس به چرخه استفاده و بهبود تجربه
            مدیریت و پیگیری مرسولات.
          </p>
        </div>

        <div className="postex-shipito-index">
          <strong>01</strong>
          <span>SHIPITO REDESIGN</span>
        </div>
      </header>

      <div className="postex-shipito-main">
        <div className="postex-shipito-visual">
          <div className="postex-shipito-image-primary">
            <img
              src="/images/postex/shipito/shipito-overview.webp"
              alt="نمای واقعی نسخه بازطراحی‌شده سرویس Shipito"
              loading="lazy"
            />
          </div>

          <div className="postex-shipito-image-secondary">
            <img
              src="/images/postex/shipito/shipito-tracking.webp"
              alt="نمای واقعی بخش پیگیری مرسولات در Shipito"
              loading="lazy"
            />
          </div>

          <div className="postex-shipito-image-caption">
            SHIPITO · PRODUCT INTERFACE
          </div>
        </div>

        <div className="postex-shipito-details">
          <div className="postex-shipito-context">
            <span>THE CONTEXT</span>
            <h2>مسئله فقط ظاهر محصول نبود.</h2>
            <p>
              Shipito سرویسی بود که از چرخه استفاده خارج شده بود. هدف، بازطراحی
              تجربه و فراهم کردن زمینه بازگشت آن به استفاده بود.
            </p>
          </div>

          <div className="postex-shipito-highlights">
            {shipitoHighlights.map((item) => (
              <article className="postex-shipito-highlight" key={item.number}>
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="postex-shipito-outcome">
            <span>OUTCOME</span>
            <strong>بازگشت Shipito به چرخه استفاده</strong>
          </div>
        </div>
      </div>

      <footer className="postex-shipito-footer">
        <span>POSTEX · SHIPITO</span>
        <span>REDESIGNING AN EXISTING PRODUCT</span>
      </footer>
    </section>
  );
}
