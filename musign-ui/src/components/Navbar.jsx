import { useState } from 'react';
import { MEGA_MENU } from '../data/siteData';

const LABELS = {
  EN: { menu: 'MENU', close: 'CLOSE', cta: 'CONTACT US', start: 'Start a project' },
  KO: { menu: '메뉴', close: '닫기', cta: '문의하기', start: '프로젝트 문의' },
  '中文': { menu: '菜单', close: '关闭', cta: '联系我们', start: '启动项目' },
};

export default function Navbar({ onOpenEnquiry, onOpenInfo, onNavigate, onSfx, lang, onChangeLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = LABELS[lang] || LABELS.EN;

  const toggleMenu = () => {
    onSfx();
    setMenuOpen((prev) => !prev);
  };

  const handleLink = (href, label) => {
    onSfx();
    setMenuOpen(false);
    if (label === 'Awards') {
      onOpenInfo('awards', 'Awards');
      return;
    }
    if (label === 'Hiring') {
      onOpenInfo('hiring', 'Careers');
      return;
    }
    if (label === 'Archive') {
      onOpenInfo('release', 'Archive');
      return;
    }
    onNavigate(href);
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
            <span>{menuOpen ? t.close : t.menu}</span>
          </button>

          <a
            className="gnb-logo"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSfx();
              setMenuOpen(false);
              onNavigate('#top');
            }}
          >
            <svg viewBox="0 0 183.41 152.84" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 0H160.48C173.15 0 183.41 10.26 183.41 22.93V152.84H126.09V59.23C126.09 56.06 123.53 53.49 120.36 53.49H114.63V152.84H68.78V59.23C68.78 56.06 66.21 53.49 63.05 53.49H57.32V152.84H22.93C10.26 152.84 0 142.58 0 129.92Z"
              />
            </svg>
            <span>
              MUSIGN<sup>®</sup>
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
            {t.cta}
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
                      handleLink(item.href, item.label);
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
                              handleLink(sub.href, sub.label);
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
            <p className="gm-col-title">Services</p>
            <ul className="gm-list">
              {MEGA_MENU.services.map((srv) => (
                <li key={srv}>
                  <button
                    type="button"
                    onClick={() => {
                      onSfx();
                      setMenuOpen(false);
                      onNavigate(srv === 'BX LAB' ? '#bxlab' : '#services');
                    }}
                  >
                    {srv}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="gm-col-title">Solutions</p>
            <ul className="gm-list">
              {MEGA_MENU.solutions.map((sol) => (
                <li key={sol}>
                  <button
                    type="button"
                    onClick={() => {
                      onSfx();
                      setMenuOpen(false);
                      if (sol === 'All Solutions') {
                        onNavigate('#products');
                      } else {
                        onOpenInfo('solution', sol);
                      }
                    }}
                  >
                    {sol}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="gm-card">
            <div>
              <p className="gm-col-title">Contact</p>
              <h3>{t.start}</h3>
              <p>
                Tell us your requirements and timeline and we will send a tailored proposal scoped to
                them.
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
                {t.cta} →
              </button>
              <div className="gm-langs">
                {['KO', 'EN', '中文'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`gm-lang-btn ${lang === code ? 'is-active' : ''}`}
                    onClick={() => {
                      onSfx();
                      onChangeLang(code);
                    }}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
