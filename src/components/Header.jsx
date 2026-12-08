import { useEffect, useState } from 'react';

const contactMethods = [
  {
    id: 'telegram',
    title: 'تلگرام',
    subtitle: 'پیام مستقیم در تلگرام',
    symbol: '↗',
    href: 'https://t.me/+989382625211',
  },
  {
    id: 'whatsapp',
    title: 'واتس‌اپ',
    subtitle: 'گفت‌وگو در واتس‌اپ',
    symbol: '↗',
    href: 'https://wa.me/989382625211',
  },
  {
    id: 'email',
    title: 'ایمیل',
    subtitle: 'hesamkhaloueiofficial@gmail.com',
    symbol: '↗',
    href: 'mailto:hesamkhaloueiofficial@gmail.com',
  },
  {
    id: 'phone',
    title: 'تماس تلفنی',
    subtitle: '+98 938 262 5211',
    symbol: '↗',
    href: 'tel:+989382625211',
  },
];

export default function Header() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    if (!isContactOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsContactOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isContactOpen]);

  return (
    <>
      <header className="site-header">
        <a className="brand-mark" href="reload" aria-label="ابتدای پورتفولیو">
          <span className="brand-symbol">H.</span>
          <span className="brand-name">AMIRHESAM KHALOUEI</span>
        </a>

        <div className="header-role">
          PRODUCT DESIGNER
          <span className="availability-dot" />
        </div>

        <button
          className="header-contact"
          type="button"
          onClick={() => setIsContactOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isContactOpen}
        >
          ارتباط با من <span>↗</span>
        </button>
      </header>

      {isContactOpen && (
        <div
          className="contact-modal-backdrop"
          onClick={() => setIsContactOpen(false)}
        >
          <section
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            dir="rtl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="contact-modal-close"
              type="button"
              onClick={() => setIsContactOpen(false)}
              aria-label="بستن پنجره"
            >
              ×
            </button>

            <div className="contact-modal-eyebrow">LET'S CONNECT</div>

            <h2 id="contact-modal-title">بیایید در ارتباط باشیم.</h2>

            <p className="contact-modal-description">
              برای شروع یک همکاری، گفت‌وگو یا طرح یک ایده، از یکی از راه‌های زیر
              با من در ارتباط باش.
            </p>

            <div className="contact-methods">
              {contactMethods.map((method) => (
                <a
                  key={method.id}
                  className="contact-method"
                  href={method.href}
                  target={
                    method.id === 'telegram' || method.id === 'whatsapp'
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    method.id === 'telegram' || method.id === 'whatsapp'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  <span className="contact-method-icon">{method.symbol}</span>

                  <span className="contact-method-info">
                    <strong>{method.title}</strong>
                    <small>{method.subtitle}</small>
                  </span>

                  <span className="contact-method-arrow">↗</span>
                </a>
              ))}
            </div>

            <div className="contact-modal-footer">
              AMIRHESAM KHALOUEI · PRODUCT DESIGNER
            </div>
          </section>
        </div>
      )}
    </>
  );
}
