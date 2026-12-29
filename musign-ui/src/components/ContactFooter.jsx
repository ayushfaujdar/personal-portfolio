export default function ContactFooter({ onOpenEnquiry, onOpenInfo, onScrollTop, onSfx }) {
  return (
    <div data-label="Contact" data-tone="light">
      <section id="contact" className="sec-light">
        <div className="sec-inner">
          <div className="contact-grid">
            <div>
              <p className="eyebrow" style={{ color: 'rgba(15,15,15,0.52)' }}>
                Contact
              </p>
              <h2 className="sec-title" style={{ color: '#0f0f0f' }}>
                Let’s talk
              </h2>

              <dl className="contact-meta">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href="mailto:hi@musign.net">hi@musign.net</a>
                  </dd>
                </div>
                <div>
                  <dt>Office</dt>
                  <dd>19F, 1089 Cheonho-Daero, Gangdong-Gu, Seoul Korea</dd>
                </div>
                <div>
                  <dt>Call</dt>
                  <dd>
                    <a href="tel:+8224766740">02 476 6740</a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="contact-cta-box">
              <h3>Planning a project?</h3>
              <p>
                Tell us your requirements and timeline and we will send a proposal scoped to them.
              </p>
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
            </div>
          </div>
        </div>
      </section>

      <footer className="r6-footer">
        <div className="r6-footer-top">
          <span>© 2026 musign</span>
          <div className="r6-footer-links">
            <a href="https://www.instagram.com/by.musign/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://blog.naver.com/musigncorp" target="_blank" rel="noreferrer">
              Blog
            </a>
            <a href="https://www.behance.net/musigncorp" target="_blank" rel="noreferrer">
              Behance
            </a>
            <button
              type="button"
              onClick={() => {
                onSfx();
                onOpenInfo('hiring', 'Careers');
              }}
            >
              Hiring
            </button>
            <button
              type="button"
              onClick={() => {
                onSfx();
                onOpenInfo('legal', 'Privacy Policy');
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
          주식회사 뮤자인 · 주소: 서울특별시 강동구 천호대로 1089, 19F (강동헤르셔타워) · 대표: 이호걸 ·
          사업자등록번호: 808-88-00950 · 이메일: hi@musign.net · 대표번호: 02-476-6740 ·{' '}
          <button
            type="button"
            style={{ textDecoration: 'underline', fontSize: 'inherit' }}
            onClick={() => {
              onSfx();
              onOpenInfo('legal', '서비스 이용약관 (Terms of Service)');
            }}
          >
            서비스 이용약관
          </button>{' '}
          ·{' '}
          <button
            type="button"
            style={{ textDecoration: 'underline', fontSize: 'inherit' }}
            onClick={() => {
              onSfx();
              onOpenInfo('legal', '개인정보 처리방침 (Privacy Policy)');
            }}
          >
            개인정보 처리방침
          </button>{' '}
          ·{' '}
          <button
            type="button"
            style={{ textDecoration: 'underline', fontSize: 'inherit' }}
            onClick={() => {
              onSfx();
              onOpenInfo('legal', '이메일 무단수집거부 (Email Rejection Notice)');
            }}
          >
            이메일 무단수집거부
          </button>
        </div>
      </footer>
    </div>
  );
}
