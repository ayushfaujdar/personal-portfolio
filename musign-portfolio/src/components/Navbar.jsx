import { useState } from 'react';
import { CONTACT, MEGA_MENU } from '../data/siteData';

export default function Navbar({ onOpenEnquiry, onNavigate, onSfx }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    onSfx();
    setMenuOpen((prev) => !prev);
  };

  const handleLink = (href, serviceIndex) => {
    onSfx();
    setMenuOpen(false);
    onNavigate(href);
    if (typeof serviceIndex === 'number') {
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent('jump-service', { detail: serviceIndex }));
      }, 650);
    }
  };

  return (
    <>
      <header className="gnb">
        <div className="gnb-bar">
          <button
            className="gnb-m"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="gnbMega"
            onClick={toggleMenu}
          >
            <span className="gnb-eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>

          <a
            className="gnb-logo"
            href="#top"
            aria-label="ayush® — Ayush Faujdar, web designer and developer"
            onClick={(e) => {
              e.preventDefault();
              handleLink('#top');
            }}
          >
            <span className="gnb-logo-mark" aria-hidden="true">
              a
            </span>
            <span>
              AYUSH<sup>®</sup>
            </span>
          </a>

          <button
            type="button"
            className="gnb-cta"
            onClick={() => {
              onSfx();
              setMenuOpen(false);
              onOpenEnquiry();
            }}
          >
            START A PROJECT
          </button>
        </div>
      </header>

      <div id="gnbMega" className={`gnb-mega ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="gm-grid">
          <div>
            <p className="gm-col-title">Menu</p>
            <ul className="gm-primary-list">
              {MEGA_MENU.primary.map((item) => (
                <li key={item.label}>
                  <a
                    className="gm-primary-link"
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink(item.href);
                    }}
                  >
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="gm-sublist">
                      {item.children.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLink(sub.href);
                            }}
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="gm-col-title">Services &amp; prices</p>
            <ul className="gm-list">
              {MEGA_MENU.services.map((srv) => (
                <li key={srv.label}>
                  <button type="button" onClick={() => handleLink(srv.href, srv.serviceIndex)}>
                    {srv.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="gm-col-title">What you get</p>
            <ul className="gm-list">
              {MEGA_MENU.extras.map((extra) => (
                <li key={extra.label}>
                  <button type="button" onClick={() => handleLink(extra.href)}>
                    {extra.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="gm-card">
            <div>
              <p className="gm-col-title">Contact</p>
              <h3>Start a project</h3>
              <p>
                Tell me about your business and I’ll reply with a fixed price and a launch
                date — typically live in about 7 days.
              </p>
              <p className="gm-contact-lines">
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram {CONTACT.instagramHandle}
                </a>
                <a href={CONTACT.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={CONTACT.portfolioUrl} target="_blank" rel="noreferrer">
                  {CONTACT.portfolioLabel}
                </a>
              </p>
            </div>
            <div>
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  onSfx();
                  setMenuOpen(false);
                  onOpenEnquiry();
                }}
              >
                START A PROJECT →
              </button>
              <p className="gm-available">
                <span className="hero-availability-dot" aria-hidden="true" />
                Available for new website projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
