import { CONTACT, FAQ_DATA } from '../data/siteData';

export default function InfoModal({ modal, onClose, onOpenEnquiry, onSfx }) {
  if (!modal) return null;
  const { type, payload } = modal;

  const close = () => {
    onSfx();
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={close}>
      <div className="qe-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="qe-hd">
          <span className="eyebrow" style={{ margin: 0 }}>
            {type === 'legal'
              ? 'Privacy'
              : type === 'faq'
              ? 'Benefits & FAQ'
              : payload.tag}
          </span>
          <button type="button" onClick={close}>
            Close ✕
          </button>
        </div>

        {type === 'legal' && (
          <div style={{ lineHeight: 1.7, fontSize: 15, color: 'rgba(255,255,255,0.8)' }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 26, color: '#fff' }}>Privacy, simply</h2>
            <p>
              This is the portfolio website of <strong>Ayush Faujdar</strong>, web designer
              &amp; developer. It does not run ads or sell data.
            </p>
            <p>
              If you send an enquiry, the details you share (business name, your name,
              email, phone and project notes) are used only to reply to you with a price
              and plan. Nothing is shared with third parties.
            </p>
            <p>
              Questions or want your details deleted? Email{' '}
              <a href={`mailto:${CONTACT.email}`} style={{ color: '#2ebd85', fontWeight: 700 }}>
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
        )}

        {type === 'faq' && (
          <div>
            <h2 style={{ margin: '0 0 16px', fontSize: 26 }}>Benefits &amp; FAQ</h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {FAQ_DATA.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ fontSize: 11, color: '#2ebd85', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {item.tag}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16, margin: '4px 0 6px' }}>{item.title}</div>
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.72)' }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="qe-ft">
              <span style={{ fontSize: 13, opacity: 0.65 }}>Still unsure? Ask me anything.</span>
              <button
                type="button"
                className="gnb-cta"
                onClick={() => {
                  close();
                  onOpenEnquiry('Website Design');
                }}
              >
                Start a project →
              </button>
            </div>
          </div>
        )}

        {type === 'article' && (
          <div>
            <img
              src={payload.img}
              alt=""
              style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: 16, marginBottom: 18 }}
            />
            <h2 style={{ margin: '0 0 10px', fontSize: 26 }}>{payload.title}</h2>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.65, fontSize: 16 }}>
              {payload.text}
            </p>
            <div className="qe-ft">
              <a className="pill-btn" href={`mailto:${CONTACT.email}`}>
                Ask me directly ↗
              </a>
              <button
                type="button"
                className="gnb-cta"
                onClick={() => {
                  close();
                  onOpenEnquiry('Website Design');
                }}
              >
                Start a project →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
