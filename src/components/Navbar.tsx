import React from "react";
import { Link, useLocation } from "react-router-dom";
const logoImage = "/assets/logo-D-e6CWLz.png";
const SunIcon = ({ className: e = `theme-icon-svg` }) => (
  <svg className={e} viewBox="0 0 24 24">
    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z" />
  </svg>
);
const MoonIcon = ({ className: e = `theme-icon-svg` }) => (
  <svg className={e} viewBox="0 0 24 24">
    <path d="M12.3 2c-.43 0-.76.35-.71.78.36 3.35-1.01 6.72-3.7 8.52-2.69 1.8-6.18 1.85-8.91.13-.37-.23-.86-.02-.95.4-.73 3.08.12 6.35 2.27 8.5 2.15 2.15 5.42 3 8.5 2.27 4.88-1.15 8.4-5.55 8.4-10.6 0-5.05-3.52-9.45-8.4-10.6-.17-.04-.34-.08-.5-.08zM9.27 12.82c3.21-1.28 5.61-4.08 6.22-7.51 3.01 1.58 5.01 4.72 5.01 8.29 0 5.18-4.22 9.4-9.4 9.4-3.57 0-6.71-2-8.29-5.01 3.43-.61 6.23-3.01 7.51-6.22z" />
  </svg>
);
const SystemIcon = ({ className: e = `theme-icon-svg` }) => (
  <svg className={e} viewBox="0 0 24 24">
    <path d="M20 3H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h6l-2 3v1h8v-1l-2-3h6c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 12H4V5h16v10z" />
  </svg>
);
const Navbar = () => {
  let [menuOpen, setMenuOpen] = React.useState(false),
    [aboutOpen, setAboutOpen] = React.useState(false),
    [involvedOpen, setInvolvedOpen] = React.useState(false),
    [scrolled, setScrolled] = React.useState(false),
    [themeMode, setThemeMode] = React.useState(
      () =>
        (typeof localStorage < `u`
          ? localStorage.getItem(`themeMode`)
          : null) || `system`
    ),
    [mobileThemeOpen, setMobileThemeOpen] = React.useState(false),
    [desktopThemeOpen, setDesktopThemeOpen] = React.useState(false),
    navbarRef = React.useRef<HTMLElement>(null),
    mobileThemeRef = React.useRef<HTMLDivElement>(null),
    desktopThemeRef = React.useRef<HTMLDivElement>(null),
    location = useLocation(),
    [activePage, setActivePage] = React.useState(`HOME`);
  React.useEffect(() => {
    switch (location.pathname.replace(/\/$/, ``) || `/`) {
      case `/mission`:
        setActivePage(`MISSION`);
        break;
      case `/what-we-build`:
        setActivePage(`WHAT WE BUILD`);
        break;
      case `/about-us`:
      case `/about`:
        setActivePage(`ABOUT`);
        break;
      case `/self`:
        setActivePage(`.self`);
        break;
      case `/self-gtld`:
        setActivePage(`.self`);
        break;
      case `/blog`:
        setActivePage(`BLOG`);
        break;
      case `/waitlist`:
        setActivePage(`WAITLIST`);
        break;
      case `/get-involved`:
        setActivePage(`GET INVOLVED`);
        break;
      default:
        setActivePage(
          /^(?:\/blog\/|\/\d{4}\/\d{2}\/\d{2}\/)/.test(location.pathname)
            ? `BLOG`
            : `HOME`
        );
    }
  }, [location]),
    React.useEffect(() => {
      let n = navbarRef.current;
      if (!n) return;
      let i = () =>
        document.documentElement.style.setProperty(
          `--tablet-header-height`,
          `${n.getBoundingClientRect().height}px`
        );
      i();
      let o = new ResizeObserver(i);
      o.observe(n);
      let s = () => {
          setMenuOpen(false),
            setAboutOpen(false),
            setInvolvedOpen(false),
            setMobileThemeOpen(false),
            setDesktopThemeOpen(false);
        },
        c = window.matchMedia(`(min-width: 1200px)`),
        l = () => s(),
        u = (t: KeyboardEvent) => {
          t.key === `Escape` &&
            (s(),
            menuOpen &&
              n.querySelector<HTMLButtonElement>(`.hamburger`)?.focus());
        };
      return (
        c.addEventListener(`change`, l),
        document.addEventListener(`keydown`, u),
        () => {
          o.disconnect(),
            c.removeEventListener(`change`, l),
            document.removeEventListener(`keydown`, u);
        }
      );
    }, [menuOpen]),
    React.useEffect(() => {
      let e = () => {
        window.scrollY > 50 ? setScrolled(true) : setScrolled(false);
      };
      return (
        window.addEventListener(`scroll`, e),
        () => window.removeEventListener(`scroll`, e)
      );
    }, []),
    React.useEffect(() => {
      let e = document.documentElement,
        t = window.matchMedia(`(prefers-color-scheme: dark)`),
        n = () => {
          themeMode === `dark`
            ? e.setAttribute(`data-theme`, `dark`)
            : themeMode === `light`
            ? e.setAttribute(`data-theme`, `light`)
            : e.setAttribute(`data-theme`, t.matches ? `dark` : `light`);
        };
      n(), localStorage.setItem(`themeMode`, themeMode);
      let r = () => {
        themeMode === `system` && n();
      };
      return (
        t.addEventListener(`change`, r),
        () => t.removeEventListener(`change`, r)
      );
    }, [themeMode]),
    React.useEffect(() => {
      let e = (e: MouseEvent) => {
        mobileThemeRef.current &&
          !mobileThemeRef.current.contains(e.target as Node) &&
          setMobileThemeOpen(false),
          desktopThemeRef.current &&
            !desktopThemeRef.current.contains(e.target as Node) &&
            setDesktopThemeOpen(false);
      };
      return (
        document.addEventListener(`mousedown`, e),
        () => document.removeEventListener(`mousedown`, e)
      );
    }, []);
  let toggleMenu = () => setMenuOpen(!menuOpen),
    selectPage = (e: string) => {
      setActivePage(e),
        setMenuOpen(false),
        setAboutOpen(false),
        setInvolvedOpen(false);
    },
    primaryLinks = [
      { name: `HOME`, path: `/` },
      { name: `.SELF`, path: `/self-gtld` },
    ],
    ThemeDropdown = ({ closeMenu: e }: { closeMenu: () => void }) => (
      <div className="theme-dropdown">
        <button
          className={`theme-option ${themeMode === `light` ? `active` : ``}`}
          onClick={() => {
            setThemeMode(`light`), e();
          }}
        >
          <SunIcon />
          <span>{`Light`}</span>
        </button>
        <button
          className={`theme-option ${themeMode === `dark` ? `active` : ``}`}
          onClick={() => {
            setThemeMode(`dark`), e();
          }}
        >
          <MoonIcon />
          <span>{`Dark`}</span>
        </button>
        <button
          className={`theme-option ${themeMode === `system` ? `active` : ``}`}
          onClick={() => {
            setThemeMode(`system`), e();
          }}
        >
          <SystemIcon />
          <span>{`System`}</span>
        </button>
      </div>
    );
  return (
    <nav ref={navbarRef} className={`navbar ${scrolled ? `scrolled` : ``}`}>
      <div className="logo-container">
        <Link to="/" onClick={() => selectPage(`HOME`)}>
          <img src={logoImage} alt="HCCF Logo" className="logo-image" />
        </Link>
      </div>
      <div className="nav-controls">
        <div
          className="theme-controller mobile-theme-controller"
          ref={mobileThemeRef}
        >
          <button
            className="theme-toggle-btn"
            onClick={() => setMobileThemeOpen(!mobileThemeOpen)}
            aria-label="Toggle theme menu"
          >
            {themeMode === `light` && <SunIcon />}
            {themeMode === `dark` && <MoonIcon />}
            {themeMode === `system` && <SystemIcon />}
          </button>
          {mobileThemeOpen && (
            <ThemeDropdown closeMenu={() => setMobileThemeOpen(false)} />
          )}
        </div>
        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle Navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
      <ul
        id="primary-navigation"
        className={`nav-menu ${menuOpen ? `open` : ``}`}
      >
        {primaryLinks.map((e) => (
          <li
            className={`nav-item ${activePage === e.name ? `active` : ``}`}
            key={e.name}
          >
            <Link
              to={e.path}
              className="nav-link"
              onClick={() => selectPage(e.name)}
            >
              {e.name}
            </Link>
          </li>
        ))}
        <li
          className={`nav-item dropdown ${
            activePage === `ABOUT` ||
            activePage === `MISSION` ||
            activePage === `WHAT WE BUILD`
              ? `active`
              : ``
          } ${aboutOpen ? `dropdown-open` : ``}`}
        >
          <div className="dropdown-trigger">
            <Link
              to=""
              className="nav-link"
              onClick={() => selectPage(`ABOUT`)}
            >{`ABOUT`}</Link>
            <button
              type="button"
              className="dropdown-toggle"
              aria-label="Toggle About submenu"
              aria-expanded={aboutOpen}
              aria-controls="about-submenu"
              onClick={() => setAboutOpen(!aboutOpen)}
            >
              <span className="dropdown-icon" aria-hidden="true">{`▾`}</span>
            </button>
          </div>
          <ul id="about-submenu" className="dropdown-menu">
            {[
              { name: `ABOUT`, path: `/about` },
              { name: `MISSION`, path: `/mission` },
              { name: `WHAT WE BUILD`, path: `/what-we-build` },
            ].map((e) => (
              <li className="dropdown-item" key={e.name}>
                <Link
                  to={e.path}
                  className={`dropdown-link ${
                    activePage === e.name ? `active-sublink` : ``
                  }`}
                  onClick={() => selectPage(e.name)}
                >
                  {e.name}
                </Link>
              </li>
            ))}
          </ul>
        </li>
        <li className={`nav-item ${activePage === `BLOG` ? `active` : ``}`}>
          <Link
            to="/blog"
            className="nav-link"
            onClick={() => selectPage(`BLOG`)}
          >{`BLOG`}</Link>
        </li>
        <li
          className={`nav-item dropdown ${
            activePage === `GET INVOLVED` ||
            activePage === `COMMUNITY` ||
            activePage === `WAITLIST`
              ? `active`
              : ``
          } ${involvedOpen ? `dropdown-open` : ``}`}
        >
          <div className="dropdown-trigger">
            <Link
              to=""
              className="nav-link"
              onClick={() => selectPage(`GET INVOLVED`)}
            >{`GET INVOLVED`}</Link>
            <button
              type="button"
              className="dropdown-toggle"
              aria-label="Toggle Get involved submenu"
              aria-expanded={involvedOpen}
              aria-controls="getInvolved-submenu"
              onClick={() => setInvolvedOpen(!involvedOpen)}
            >
              <span className="dropdown-icon" aria-hidden="true">{`▾`}</span>
            </button>
          </div>
          <ul id="getInvolved-submenu" className="dropdown-menu">
            <li className="dropdown-item">
              <Link
                to="/get-involved"
                className={`dropdown-link ${
                  activePage === `GET INVOLVED` ? `active-sublink` : ``
                }`}
                onClick={() => selectPage(`GET INVOLVED`)}
              >{`GET INVOLVED`}</Link>
            </li>
            <li className="dropdown-item">
              <Link
                to="/waitlist"
                className={`dropdown-link ${
                  activePage === `WAITLIST` ? `active-sublink` : ``
                }`}
                aria-current={activePage === `WAITLIST` ? `page` : undefined}
                onClick={() => selectPage(`WAITLIST`)}
              >
                .SELF WAITLIST
              </Link>
            </li>
            <li className="dropdown-item">
              <a
                href="https://community.hccf.onmy.cloud"
                target="_blank"
                rel="noopener noreferrer"
                className={`dropdown-link ${
                  activePage === `COMMUNITY` ? `active-sublink` : ``
                }`}
                onClick={() => selectPage(`COMMUNITY`)}
              >{`COMMUNITY`}</a>
            </li>
          </ul>
        </li>
        <li className="nav-item desktop-theme-item">
          <div className="theme-controller" ref={desktopThemeRef}>
            <button
              className="theme-toggle-btn"
              onClick={() => setDesktopThemeOpen(!desktopThemeOpen)}
              aria-label="Toggle theme menu"
            >
              {themeMode === `light` && <SunIcon />}
              {themeMode === `dark` && <MoonIcon />}
              {themeMode === `system` && <SystemIcon />}
            </button>
            {desktopThemeOpen && (
              <ThemeDropdown closeMenu={() => setDesktopThemeOpen(false)} />
            )}
          </div>
        </li>
        <li className="mobile-donate-item">
          <a
            href="https://www.zeffy.com/en-US/donation-form/self-help-build-a-more-human-centered-internet"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: `none` }}
          >
            <button className="donate-btn">{`DONATE`}</button>
          </a>
        </li>
      </ul>
      <div className="desktop-donate">
        <a
          href="https://www.zeffy.com/en-US/donation-form/self-help-build-a-more-human-centered-internet"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: `none` }}
        >
          <button className="donate-btn">{`DONATE`}</button>
        </a>
      </div>
    </nav>
  );
};
export default Navbar;
