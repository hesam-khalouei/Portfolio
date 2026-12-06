import React from 'react';
import '../styles/slides/slide-10.css';

export default function Slide10PostexShipito() {
  return (
    <section className="slide-10 postex-shipito" dir="rtl">
      <div className="postex-shipito__container">
        <header className="postex-shipito__header">
          <div>
            <span className="postex-shipito__eyebrow">
              POSTEX / PRODUCT REDESIGN
            </span>
            <h2 className="postex-shipito__title">
              بازگرداندن یک محصول به چرخه استفاده
            </h2>
          </div>

          <span className="postex-shipito__number">01 / 03</span>
        </header>

        <div className="postex-shipito__story">
          <div className="postex-shipito__visual">
            <div className="postex-shipito__visual-label">
              SHIPITO
              <span>PRODUCT EXPERIENCE</span>
            </div>

            <div className="postex-shipito__screen postex-shipito__screen--back">
              <img
                src="/images/postex/shipito.png"
                alt="نمایی از محصول شیپیتو"
                loading="lazy"
              />
            </div>

            <div className="postex-shipito__screen postex-shipito__screen--front">
              <img
                src="/images/postex/shipito2.png"
                alt="نمای دوم از محصول بازطراحی‌شده شیپیتو"
                loading="lazy"
              />
            </div>

            <div className="postex-shipito__visual-accent" />
          </div>

          <div className="postex-shipito__content">
            <div className="postex-shipito__context">
              <span className="postex-shipito__context-index">01</span>
              <div>
                <span className="postex-shipito__section-label">
                  THE CHALLENGE
                </span>
                <h3>محصولی خارج از چرخه استفاده</h3>
                <p>
                  شیپیتو محصولی بود که استفاده از آن متوقف شده بود و نیاز به
                  بازنگری در تجربه محصول داشت.
                </p>
              </div>
            </div>

            <div className="postex-shipito__separator" />

            <div className="postex-shipito__context">
              <span className="postex-shipito__context-index">02</span>
              <div>
                <span className="postex-shipito__section-label">
                  MY CONTRIBUTION
                </span>
                <h3>بازطراحی تجربه محصول</h3>
                <p>با بازطراحی شیپیتو، محصول دوباره به چرخه استفاده بازگشت.</p>
              </div>
            </div>

            <div className="postex-shipito__outcome">
              <span className="postex-shipito__outcome-icon">↗</span>
              <div>
                <span>OUTCOME</span>
                <strong>بازگشت محصول به چرخه استفاده</strong>
              </div>
            </div>
          </div>
        </div>

        <footer className="postex-shipito__footer">
          <span>SHIPITO REDESIGN</span>
          <span>PRODUCT DESIGN · POSTEX</span>
        </footer>
      </div>
    </section>
  );
}
