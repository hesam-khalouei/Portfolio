export default function Header() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label="ابتدای پورتفولیو">
        <span className="brand-symbol">H.</span>
        <span className="brand-name">AMIRHESAM KHALOUEI</span>
      </a>

      <div className="header-role">
        PRODUCT DESIGNER
        <span className="availability-dot" />
      </div>

      <a className="header-contact" href="mailto:hesam.khalouei8@gmail.com">
        ارتباط با من <span>↗</span>
      </a>
    </header>
  );
}
