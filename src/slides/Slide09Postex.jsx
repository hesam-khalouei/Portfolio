import React from 'react';
import '../styles/slides/slide-09.css';

export default function Slide09Postex() {
  return (
    <section className="slide-09 postex-intro" dir="rtl">
      <div className="postex-intro__container">
        <div className="postex-intro__topline">
          <span className="postex-intro__eyebrow">
            SELECTED CASE STUDY / 02
          </span>

          <span className="postex-intro__period">مهر ۱۴۰۳ — فروردین ۱۴۰۴</span>
        </div>

        <div className="postex-intro__main">
          <div className="postex-intro__content">
            <div className="postex-intro__brand">
              <span className="postex-intro__brand-mark" />
              <span>POSTEX</span>
            </div>

            <h1 className="postex-intro__title">
              بازطراحی تجربه
              <br />
              در دنیای لجستیک
            </h1>

            <p className="postex-intro__description">
              از بازگرداندن یک محصول به چرخه استفاده تا طراحی سرویس‌های جدید
              برای توسعه کسب‌وکار پستکس.
            </p>

            <div className="postex-intro__role">
              <span className="postex-intro__role-label">نقش من در پروژه</span>

              <strong>Team Lead Design</strong>
            </div>

            <div className="postex-intro__tags">
              <span>Logistics</span>
              <span>Product Design</span>
              <span>Design System</span>
              <span>E-commerce</span>
            </div>
          </div>

          <div className="postex-intro__visual">
            <div className="postex-intro__visual-glow" />

            <div className="postex-intro__image postex-intro__image--main">
              <img
                src="/images/postex/postex.png"
                alt="نمایی از محصول پستکس"
                loading="lazy"
              />
            </div>

            <div className="postex-intro__image postex-intro__image--sbs">
              <span className="postex-intro__image-caption">
                SHIP BY SELLER
              </span>
              <img
                src="/images/postex/sbs.png"
                alt="نمای سرویس Ship by Seller"
                loading="lazy"
              />
            </div>

            <div className="postex-intro__image postex-intro__image--shipito">
              <span className="postex-intro__image-caption">SHIPITO</span>
              <img
                src="/images/postex/shipito2.png"
                alt="نمای محصول شیپیتو"
                loading="lazy"
              />
            </div>

            <span className="postex-intro__visual-index">02</span>
          </div>
        </div>

        <div className="postex-intro__bottom">
          <div className="postex-intro__bottom-line" />
          <span>PRODUCT DESIGN · LOGISTICS PLATFORM</span>
          <span>POSTEX CASE STUDY</span>
        </div>
      </div>
    </section>
  );
}
