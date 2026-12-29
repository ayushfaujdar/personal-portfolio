import { CONTACT } from '../data/siteData';

export default function ContactFooter({ onOpenEnquiry, onOpenInfo, onNavigate, onScrollTop, onSfx }) {
  const go = (href) => {
    onSfx();
    onNavigate(href);
  };

  return (
    <div data-label="Contact" data-tone="light">
      <section id="contact" className="sec-light">
        <div className="sec-inner">
          <div className="contact-grid">
            <div>
              <p className="eyebrow" style={{ color: '#0B6B4A' }}>
                Contact · Available for new website projects
              </p>
              <h2 className="sec-title" style={{ color: '#0f0f0f' }}>
                Let’s build your website
              </h2>
              <p className="contact-lead">
                I’m Ayush Faujdar, a web designer &amp; developer. Tell me about your
                business and I’ll reply with a fixed price and a launch date.
              </p>

              <dl className="contact-meta">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
                      {CONTACT.instagramHandle}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>LinkedIn</dt>
                  <dd><a href={CONTACT.linkedinUrl} target="_blank" rel="noreferrer">{CONTACT.linkedinLabel}</a></dd>
                </div>
                <div>
                  <dt>Portfolio</dt>
                  <dd><a href={CONTACT.portfolioUrl} target="_blank" rel="noreferrer">{CONTACT.portfolioLabel}</a></dd>
                </div>
                <div>
                  <dt>Working with</dt>
                  <dd>Small businesses in India + the US</dd>
                </div>
              </dl>
            </div>

            <div className="contact-cta-box">
              <h3>Planning a website?</h3>
              <p>
                Websites from <strong>₹7,999 / $499</strong>, e-commerce from{' '}
                <strong>₹14,999 / $799</strong>, booking included — typically live in
                about 7 days.
              </p>
              <div className="contact-cta-row">
                <button
                  type="button"
                  className="dark-cta-btn"
                  onClick={() => {
                    onSfx();
                    onOpenEnquiry();
                  }}
                >
                  Start a project ↗
                </button>
                <a className="contact-mail-btn" href={`mailto:${CONTACT.email}`}>
                  Email me directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="r6-footer">
        <div className="r6-footer-top">
          <span>© 2026 Ayush Faujdar — Web Designer &amp; Developer</span>
          <div className="r6-footer-links">
            <button type="button" onClick={() => go('#works')}>
              Works
            </button>
            <button type="button" onClick={() => go('#services')}>
              Services &amp; prices
            </button>
            <button type="button" onClick={() => go('#process')}>
              Process
            </button>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
              Instagram {CONTACT.instagramHandle}
            </a>
            <a href={`mailto:${CONTACT.email}`}>Email</a>
            <a href={CONTACT.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={CONTACT.portfolioUrl} target="_blank" rel="noreferrer">Portfolio</a>
            <button
              type="button"
              onClick={() => {
                onSfx();
                onOpenInfo('legal', 'Privacy');
              }}
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => {
                onSfx();
                onScrollTop();
              }}
            >
              Back to top ↑
            </button>
          </div>
        </div>
        <div className="r6-footer-corp">
          ayush® · Ayush Faujdar · Business websites, e-commerce stores and AI chatbots
          for small businesses in India and the US · {CONTACT.email} · Instagram{' '}
          {CONTACT.instagramHandle} · {CONTACT.portfolioLabel}
        </div>
      </footer>
    </div>
  );
}
