import '../styles/slides/slide-27.css';

export default function Slide27ITSaaz() {
  const offices = Array.from({ length: 6 }, (_, index) => index + 1);

  return (
    <section className="slide-27-itsaaz" dir="rtl">
      <div className="i27-container">
        {/* Header */}
        <header className="i27-header">
          <div className="i27-eyebrow">
            <span className="i27-eyebrow-dot" />
            IT SAAZ / SERVICE NETWORK
          </div>

          <h1>
            پنل یکپارچه
            <br />
            <span>مدیریت دفاتر پیشخوان</span>
          </h1>

          <p>
            بستری برای مدیریت و ارائه خدمات از طریق شبکه گسترده دفاتر پیشخوان
          </p>
        </header>

        {/* Main content */}
        <div className="i27-content">
          {/* Metric */}
          <div className="i27-metric">
            <div className="i27-metric-number">
              <strong>۱۳,۰۰۰</strong>
              <span>دفتر پیشخوان</span>
            </div>

            <div className="i27-metric-description">
              استفاده‌کننده از پنل
              <small>مقیاس استفاده در مقطع فعالیت</small>
            </div>
          </div>

          {/* Network */}
          <div className="i27-network-section">
            <div className="i27-network-label">
              <span>CONNECTED SERVICE NETWORK</span>
              <i />
            </div>

            <div className="i27-network">
              {/* Connection lines */}
              <div className="i27-network-lines">
                <i className="i27-line i27-line-1" />
                <i className="i27-line i27-line-2" />
                <i className="i27-line i27-line-3" />
                <i className="i27-line i27-line-4" />
                <i className="i27-line i27-line-5" />
                <i className="i27-line i27-line-6" />
              </div>

              {/* Center */}
              <div className="i27-network-center">
                <div className="i27-center-icon">
                  <i />
                  <i />
                  <i />
                </div>

                <strong>پنل دفاتر پیشخوان</strong>
                <small>مدیریت خدمات</small>
              </div>

             
                {/* Network nodes */}
                {offices.map((office) => (
                <div
                    className={`i27-node i27-node-${office}`}
                    key={office}
                    aria-hidden="true"
                >
                    <i />
                </div>
                ))}


            {/* Caption */}
            <div className="i27-network-caption">
              <span>یک پنل</span>
              <i />
              <span>هزاران نقطه ارائه خدمت</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="i27-footer">
          <span>IT SAAZ</span>
          <span>۱۳,۰۰۰ نقطه اتصال به شبکه خدمات</span>
        </footer>
      </div>
    </section>
  );
}
