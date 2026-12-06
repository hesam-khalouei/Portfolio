const products = [
  {
    number: '01',
    title: 'اعتبار پرستیژ',
    description:
      'یکی از محصولات اعتباری اوانو با مسیر و شرایط استفاده مختص خود.',
    image: '/images/ewano/products/prestige.webp',
    imageAlt: 'تصویر رابط کاربری اعتبار پرستیژ اوانو',
    category: 'PRESTIGE CREDIT',
  },
  {
    number: '02',
    title: 'اعتبار ۶ قسطه',
    description: 'دریافت اعتبار و بازپرداخت آن در قالب اقساط مشخص.',
    image: '/images/ewano/products/installment-credit.webp',
    imageAlt: 'تصویر رابط کاربری اعتبار شش قسطه اوانو',
    category: 'INSTALLMENT CREDIT',
  },
  {
    number: '03',
    title: 'اعتبار اوانو فراگیر',
    description: 'یکی دیگر از مسیرهای ارائه اعتبار در اکوسیستم خدمات اوانو.',
    image: '/images/ewano/products/faragir-credit.webp',
    imageAlt: 'تصویر رابط کاربری اعتبار اوانو فراگیر',
    category: 'FARAGIR CREDIT',
  },
  {
    number: '04',
    title: 'اعتبار خدمات اپراتوری',
    description: 'اعتبار قابل استفاده در ارتباط با خدمات اپراتوری.',
    image: '/images/ewano/products/operator-credit.webp',
    imageAlt: 'تصویر رابط کاربری اعتبار خدمات اپراتوری اوانو',
    category: 'OPERATOR CREDIT',
  },
];

export default function Slide08EwanoProducts() {
  return (
    <section className="ewano-products-slide">
      <header className="ewano-products-header">
        <div>
          <div className="eyebrow">EWANO CASE STUDY · PRODUCT ECOSYSTEM</div>

          <h1 className="ewano-products-title">
            یک پلتفرم،
            <br />
            <span>چند تجربه اعتباری</span>
          </h1>

          <p className="ewano-products-intro">
            طراحی تجربه برای چهار محصول اعتباری با ماهیت و مسیرهای استفاده
            متفاوت.
          </p>
        </div>

        <div className="ewano-products-count">
          <strong>04</strong>
          <span>PRODUCTS</span>
        </div>
      </header>

      <div className="ewano-products-grid">
        {products.map((product) => (
          <article className="ewano-product" key={product.number}>
            <div className="ewano-product-visual">
              <div className="ewano-product-visual-top">
                <span>{product.number}</span>
                <span>{product.category}</span>
              </div>

              <div className="ewano-product-image">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                />
              </div>

              <span className="ewano-product-image-caption">
                PRODUCT INTERFACE
              </span>
            </div>

            <div className="ewano-product-copy">
              <h2>{product.title}</h2>
              <p>{product.description}</p>
            </div>

            <div className="ewano-product-bottom">
              <span>EWANO CREDIT</span>
              <span>{product.number} / 04</span>
            </div>
          </article>
        ))}
      </div>

      <footer className="ewano-products-footer">
        <span>EWANO · CREDIT PRODUCTS</span>
        <span>DESIGNING CONNECTED PRODUCT EXPERIENCES</span>
      </footer>
    </section>
  );
}
