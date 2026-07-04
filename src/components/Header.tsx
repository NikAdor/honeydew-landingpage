const NAV_LINKS = ["Your Team", "Solutions", "Blog", "Pricing"];

const LOGO_SRC = "/Honeydew_Flat_Logo.svg";

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <a href="#" className="logo">
          <img src={LOGO_SRC} alt="HoneyDew" />
          <span className="logo-word">HoneyDew</span>
        </a>
        {/* <nav className="nav">
          {NAV_LINKS.map((label) => (
            <a key={label} href="#" className="nav-link">
              {label}
            </a>
          ))}
        </nav> */}
      </div>

      <div className="header-right">
        {/* <a href="#" className="login-link">
          Log In
        </a> */}
        <div className="btn-border-wrap">
          <a
            href="https://www.facebook.com/thehoneydew.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <span className="btn-label">Join Waitlist</span>
          </a>
        </div>
      </div>
    </header>
  );
}
