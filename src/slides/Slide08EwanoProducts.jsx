import React from 'react';

export default function Slide08EwanoProducts() {
  const products = [
    {
      number: '01',
      name: 'اعتبار پرستیژ',
      english: 'PRESTIGE CREDIT',
      description: 'یکی از محصولات اعتباری اوانو',
      className: 'prestige',
    },
    {
      number: '02',
      name: 'اعتبار اوانو ـ فراگیر',
      english: 'GENERAL CREDIT',
      description: 'محصول اعتباری فراگیر',
      className: 'general',
    },
    {
      number: '03',
      name: 'اعتبار خدمات اپراتوری',
      english: 'OPERATOR SERVICES',
      description: 'اعتبار مرتبط با خدمات اپراتوری',
      className: 'operator',
    },
  ];

  return (
    <section className="slide-08">
      <div className="products-heading">
        <div>
          <span className="products-eyebrow">EWANO / CREDIT ECOSYSTEM</span>
          <h1>
            یک پلتفرم، <span>چند تجربه اعتباری</span>
          </h1>
          <p className="products-intro">
            سبد محصولات اعتباری اوانو، با مسیرها و تجربه‌های متفاوت برای
            پاسخ‌گویی به نیازهای متنوع کاربران.
          </p>
        </div>

        <div className="products-index" dir="ltr">
          <span>PRODUCT</span>
          <strong>04</strong>
          <span>CREDIT SERVICES</span>
        </div>
      </div>

      <div className="products-layout">
        <article className="product-feature">
          <div className="feature-topline">
            <span>02 / FEATURED PRODUCT</span>
            <span className="feature-dot" />
          </div>

          <div className="feature-content">
            <span className="feature-label">INSTALLMENT CREDIT</span>
            <h2>
              اعتبار
              <br />۶ قسطه
            </h2>
            <p>
              یکی از مسیرهای اصلی تجربه اعتباری اوانو، با امکان بازپرداخت در شش
              قسط.
            </p>
          </div>

          <div className="feature-bottom">
            <span>شش قسط، یک تجربه اعتباری</span>
            <span className="feature-arrow">↙</span>
          </div>

          <div className="feature-watermark" aria-hidden="true">
            06
          </div>
        </article>

        <div className="products-list">
          <div className="products-list-heading">
            <span>OTHER CREDIT PRODUCTS</span>
            <span>۰۳ محصول دیگر</span>
          </div>

          {products.map((product) => (
            <article
              className={`product-row product-${product.className}`}
              key={product.number}>
              <span className="product-number">{product.number}</span>

              <div className="product-info">
                <span className="product-english" dir="ltr">
                  {product.english}
                </span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>

              <span className="product-symbol" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>

      <div className="products-footer">
        <span>اعتبار اوانو</span>
        <span className="footer-line" />
        <p>طراحی تجربه‌ای منسجم برای محصولات اعتباری متنوع</p>
      </div>
    </section>
  );
}
