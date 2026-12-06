import React from 'react';
import '../styles/slides/slide-11.css';

export default function Slide11PostexServices() {
  return (
    <section className="slide-11 postex-services" dir="rtl">
      <div className="postex-services__container">
        <header className="postex-services__header">
          <div>
            <span className="postex-services__eyebrow">
              POSTEX / SERVICE DEVELOPMENT
            </span>
            <h2 className="postex-services__title">
              طراحی سرویس‌هایی برای توسعه کسب‌وکار
            </h2>
            <p className="postex-services__description">
              توسعه تجربه ارسال برای فروشندگان، با دو راهکار مکمل در اکوسیستم
              پستکس.
            </p>
          </div>

          <span className="postex-services__index">02 / 03</span>
        </header>

        <div className="postex-services__projects">
          <article className="postex-services__project postex-services__project--seller">
            <div className="postex-services__project-top">
              <span className="postex-services__number">01</span>
              <span className="postex-services__type">SELLER EXPERIENCE</span>
            </div>

            <div className="postex-services__project-heading">
              <h3>Ship by Seller</h3>
              <span className="postex-services__project-subtitle">
                ارسال توسط فروشنده
              </span>
            </div>

            <p className="postex-services__project-description">
              پیشنهاد و طراحی سرویسی برای ارسال سفارش‌های فروشندگان دیجی‌کالا از
              طریق شبکه پستکس.
            </p>

            <div className="postex-services__image postex-services__image--seller">
              <img
                src="/images/postex/sbs.png"
                alt="نمای سرویس Ship by Seller"
                loading="lazy"
              />
            </div>

            <div className="postex-services__project-footer">
              <span>سرویس پیشنهادی و راه‌اندازی‌شده</span>
              <span className="postex-services__arrow">↙</span>
            </div>
          </article>

          <article className="postex-services__project postex-services__project--bulk">
            <div className="postex-services__project-top">
              <span className="postex-services__number">02</span>
              <span className="postex-services__type">BULK SHIPMENT</span>
            </div>

            <div className="postex-services__project-heading">
              <h3>Bulk</h3>
              <span className="postex-services__project-subtitle">
                ثبت گروهی مرسوله
              </span>
            </div>

            <p className="postex-services__project-description">
              طراحی سرویسی برای ثبت هم‌زمان تعداد زیادی مرسوله؛ راهکاری برای
              ساده‌تر شدن فرایند ارسال فروشندگان.
            </p>

            <div className="postex-services__image postex-services__image--bulk">
              <img
                src="/images/postex/bulk.png"
                alt="نمای سرویس ثبت گروهی مرسوله Bulk"
                loading="lazy"
              />
            </div>

            <div className="postex-services__project-footer">
              <span>طراحی تجربه ثبت گروهی</span>
              <span className="postex-services__arrow">↙</span>
            </div>
          </article>
        </div>

        <div className="postex-services__impact">
          <div className="postex-services__impact-number">
            <strong>۳۰٪</strong>
            <span>رشد تعداد سفارش‌ها</span>
          </div>

          <div className="postex-services__impact-divider" />

          <div className="postex-services__impact-text">
            <span className="postex-services__impact-label">
              BUSINESS IMPACT
            </span>
            <p>
              رشد ثبت‌شده طی ۶ ماه، در نتیجه راه‌اندازی مجموع دو سرویس Ship by
              Seller و Bulk.
            </p>
          </div>
        </div>

        <footer className="postex-services__footer">
          <span>POSTEX CASE STUDY</span>
          <span>PRODUCT DESIGN · SERVICE DEVELOPMENT</span>
        </footer>
      </div>
    </section>
  );
}
