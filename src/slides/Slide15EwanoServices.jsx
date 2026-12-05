import React from 'react';

const services = [
  {
    number: '01',
    title: 'پرداخت قبوض',
    english: 'BILL PAYMENT',
    description: 'دسترسی به فرایند پرداخت قبوض',
    tone: 'blue',
  },
  {
    number: '02',
    title: 'تراکنش‌ها',
    english: 'TRANSACTIONS',
    description: 'مشاهده و پیگیری تراکنش‌های کاربر',
    tone: 'sage',
  },
  {
    number: '03',
    title: 'پرداخت‌ها',
    english: 'PAYMENTS',
    description: 'تعامل با خدمات پرداخت در اپلیکیشن',
    tone: 'warm',
  },
];

export default function Slide15EwanoServices() {
  return (
    <section className="slide-15">
      <header className="services-header">
        <div>
          <span className="services-eyebrow">EWANO / DIGITAL SERVICES</span>
          <h1>
            تجربه‌ای فراتر از اعتبار؛
            <span> یک اکوسیستم خدماتی</span>
          </h1>
          <p>
            طراحی تجربه خدمات مختلف در کنار محصولات اعتباری، برای ایجاد یک مسیر
            یکپارچه در اپلیکیشن اوانو.
          </p>
        </div>

        <div className="services-count" dir="ltr">
          <strong>03</strong>
          <span>SERVICE AREAS</span>
        </div>
      </header>

      <div className="services-composition">
        <div className="services-main-statement">
          <span>ONE APP / MULTIPLE NEEDS</span>
          <h2>
            از مدیریت اعتبار
            <br />
            تا خدمات روزمره
          </h2>
          <p>
            ایجاد پیوستگی میان سرویس‌های مختلف، بدون گم شدن کاربر در پیچیدگی
            محصول.
          </p>
          <div className="services-orbit" aria-hidden="true">
            <span className="orbit-center">E</span>
            <span className="orbit-node orbit-node-one" />
            <span className="orbit-node orbit-node-two" />
            <span className="orbit-node orbit-node-three" />
          </div>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <article
              className={`service-item service-${service.tone}`}
              key={service.number}>
              <div className="service-item-top">
                <span>{service.number}</span>
                <span dir="ltr">{service.english}</span>
              </div>

              <div className="service-item-main">
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <span className="service-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="services-footer">
        <span>15 / EWANO CASE STUDY</span>
        <span>CONNECTED DIGITAL EXPERIENCE</span>
      </footer>
    </section>
  );
}
