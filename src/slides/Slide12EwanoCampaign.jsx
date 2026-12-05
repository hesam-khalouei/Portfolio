import React from 'react';

const campaignLayers = [
  {
    number: '01',
    title: 'پیام کمپین',
    description: 'انتقال سریع و روشن پیشنهاد اعتباری به مخاطب',
  },
  {
    number: '02',
    title: 'تجربه لندینگ',
    description: 'ساختاردهی محتوا و هدایت کاربر در صفحه کمپین',
  },
  {
    number: '03',
    title: 'اقدام کاربر',
    description: 'اتصال پیام کمپین به مسیر مشاهده و دریافت اعتبار',
  },
];

export default function Slide12EwanoCampaign() {
  return (
    <section className="slide-12">
      <header className="campaign-header">
        <span className="campaign-eyebrow">EWANO / CAMPAIGN EXPERIENCE</span>

        <h1>
          کمپین فقط یک پیام نیست؛
          <span> شروع یک تجربه است.</span>
        </h1>

        <p>
          طراحی لندینگ‌پیج‌های اعتباری با هدف تبدیل پیام کمپین به تجربه‌ای روشن،
          منسجم و قابل‌اقدام برای کاربران.
        </p>
      </header>

      <main className="campaign-main">
        <div className="campaign-visual">
          <div className="campaign-visual-top">
            <span>CAMPAIGN LANDING PAGE</span>
            <span>EWANO</span>
          </div>

          <div className="campaign-mockup">
            <div className="mockup-browser">
              <div className="browser-controls">
                <i />
                <i />
                <i />
                <span>ewano.ir / campaign</span>
              </div>

              <div className="mockup-content">
                <span className="mockup-kicker">CREDIT CAMPAIGN</span>
                <div className="mockup-title">
                  تجربه‌ای تازه
                  <br />
                  برای خرید اعتباری
                </div>
                <div className="mockup-description">
                  <span />
                  <span />
                </div>
                <div className="mockup-button">مشاهده اعتبار</div>
                <div className="mockup-decoration">E</div>
              </div>
            </div>
          </div>

          <div className="campaign-visual-caption">
            <span>LANDING PAGE STRUCTURE</span>
            <span>01 / 03</span>
          </div>
        </div>

        <div className="campaign-strategy">
          <div className="strategy-heading">
            <span>EXPERIENCE STRUCTURE</span>
            <h2>از پیام تا اقدام</h2>
          </div>

          <div className="campaign-layers">
            {campaignLayers.map((layer) => (
              <article className="campaign-layer" key={layer.number}>
                <span className="layer-number">{layer.number}</span>
                <div>
                  <h3>{layer.title}</h3>
                  <p>{layer.description}</p>
                </div>
                <span className="layer-arrow">↙</span>
              </article>
            ))}
          </div>

          <div className="campaign-principle">
            <span>DESIGN PRINCIPLE</span>
            <p>هماهنگی میان پیام، محتوای صفحه و مسیر بعدی کاربر</p>
          </div>
        </div>
      </main>

      <footer className="campaign-footer">
        <span>FROM CAMPAIGN TO PRODUCT</span>
        <span>EWANO DIGITAL EXPERIENCE</span>
      </footer>
    </section>
  );
}
