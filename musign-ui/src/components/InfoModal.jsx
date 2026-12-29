import { RELEASE_DATA, WORKS_DATA } from '../data/siteData';

const SOLUTION_INFO = {
  'sufly® CRM': {
    tag: 'B2B Sales Management SaaS',
    summary:
      'From lead intake to contracts and project operations in one flow. Verified contract close rate growth from 2% to 30%.',
    points: ['Lead pipeline & automated quote tracking', 'Contract & retainer lifecycle management', 'Client portal integration with m-CMS'],
  },
  CAIR: {
    tag: 'AI Search Readiness & Behavior Report',
    summary:
      'Checks from a URL alone whether AI search engines (GEO/AIO) can read your site, plus real-time conversion tracking.',
    points: ['AI crawlability & structured-data audit', 'Visitor journey & conversion attribution', 'Automated SEO/GEO snapshot reports'],
  },
  'm-CMS™': {
    tag: 'Proprietary AI-Native Web CMS',
    summary:
      'Developed in-house by musign since 2014 so marketing and brand teams own their site without developer bottlenecks.',
    points: ['AI copy generation & typo checking', 'Automated KO / EN / ZH translation', 'Built-in SEO/GEO automation & 2FA'],
  },
  'sufly®': {
    tag: 'On-Demand Creative Subscription',
    summary:
      'Keep a dedicated creative team that already knows your brand for AI visuals, key visuals, social campaigns, and UX.',
    points: ['Predictable monthly subscription', 'AI visual production & brand key visuals', 'Annual site & commerce design ops'],
  },
  reelss: {
    tag: 'Imweb Commerce App',
    summary: 'Short-form shoppable video widget linked directly to store products to lift PDP engagement and add-to-cart rates.',
    points: ['Vertical short-form video feeds', 'Direct product card tagging', 'Lightweight mobile playback'],
  },
  LENIS: {
    tag: 'Imweb Commerce App',
    summary: 'Rule-based popup and campaign banner engine triggered by schedule, audience segment, and cart state.',
    points: ['Scheduled campaign launches', 'Exit-intent & scroll triggers', 'Zero-code visual templates'],
  },
  kakkung: {
    tag: 'Imweb Commerce App',
    summary: 'Smart product discovery suite adding faceted filters, build-your-own bundles, and personalized recommendations.',
    points: ['Dynamic attribute filtering', 'Custom bundle builder UX', 'Cross-sell recommendations'],
  },
  'm-CARE': {
    tag: 'Managed Infrastructure & WAF',
    summary: 'In partnership with Gabia AWS, provides pooling management, access control, WAF protection, and 24/7 monitoring.',
    points: ['Managed AWS & Gabia cloud ops', 'Web Application Firewall (WAF)', 'Continuous uptime & SLA response'],
  },
};

export default function InfoModal({ modal, onClose, onOpenEnquiry, onSfx }) {
  if (!modal) return null;
  const { type, payload } = modal;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="qe-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="qe-hd">
          <span className="eyebrow" style={{ margin: 0 }}>
            {type === 'hiring'
              ? 'Careers · musign'
              : type === 'legal'
              ? 'Legal & Policy'
              : type === 'release'
              ? 'All Release · Insights & News'
              : type === 'article'
              ? payload.tag
              : SOLUTION_INFO[payload]?.tag || 'Solution Overview'}
          </span>
          <button
            type="button"
            onClick={() => {
              onSfx();
              onClose();
            }}
          >
            Close ✕
          </button>
        </div>

        {type === 'hiring' && (
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 28 }}>We are musigner.</h2>
            <p style={{ color: 'rgba(255,255,255,0.74)', lineHeight: 1.6 }}>
              Join our Seoul team in Gangdong-gu (19F, 1089 Cheonho-daero). Strategy, design,
              engineering, and operations work together under one roof.
            </p>
            <div style={{ display: 'grid', gap: 10, margin: '20px 0' }}>
              {[
                { role: 'Web Planner / IA Strategist', team: 'Digital Planning' },
                { role: 'UX / UI & BX Designer', team: 'Design & BX Lab' },
                { role: 'Interactive Web Publisher (GSAP / WebGL)', team: 'Creative Tech' },
                { role: 'Full-Stack Engineer (React / Node / m-CMS)', team: 'Platform Engineering' },
              ].map((job) => (
                <div
                  key={job.role}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{job.role}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>{job.team}</div>
                  </div>
                  <button
                    type="button"
                    className="pill-btn"
                    onClick={() => {
                      onSfx();
                      onClose();
                      onOpenEnquiry('Other');
                    }}
                  >
                    Apply ↗
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {type === 'legal' && (
          <div style={{ lineHeight: 1.7, fontSize: 14, color: 'rgba(255,255,255,0.78)' }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 26, color: '#fff' }}>{payload}</h2>
            <p>
              <strong>Controller:</strong> musign Inc. (주식회사 뮤자인) · Representative: Ho-geol Lee
              (이호걸) · Business Reg No: 808-88-00950
            </p>
            <p>
              <strong>Collected Data &amp; Purpose:</strong> Company name, contact name, email
              address, phone number, selected services, and inquiry attachments are collected solely
              to review project inquiries and hiring applications and respond with proposals or
              scheduling.
            </p>
            <p>
              <strong>Retention &amp; Contact:</strong> Retained for up to 3 years from receipt and
              destroyed without delay upon request (`hi@musign.net` / `+82-2-476-6740`).
            </p>
          </div>
        )}

        {type === 'release' && (
          <div>
            <h2 style={{ margin: '0 0 16px', fontSize: 26 }}>All Releases &amp; Insights</h2>
            <div style={{ display: 'grid', gap: 12 }}>
              {RELEASE_DATA.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: 10,
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    style={{ width: 68, height: 52, objectFit: 'cover', borderRadius: 10 }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, color: '#60a5fa', fontWeight: 700 }}>{item.tag}</div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{item.title}</div>
                  </div>
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {type === 'article' && (
          <div>
            <img
              src={payload.img}
              alt={payload.title}
              style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: 16, marginBottom: 18 }}
            />
            <h2 style={{ margin: '0 0 10px', fontSize: 26 }}>{payload.title}</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.65 }}>
              Published by musign Magazine &amp; Insight Team. Read the full editorial release on our
              official Naver Blog or discuss how these insights apply to your upcoming web renewal.
            </p>
            <div className="qe-ft">
              <a className="pill-btn" href={payload.href} target="_blank" rel="noreferrer">
                Open on Blog ↗
              </a>
              <button
                type="button"
                className="gnb-cta"
                onClick={() => {
                  onSfx();
                  onClose();
                  onOpenEnquiry('Website');
                }}
              >
                Talk to us →
              </button>
            </div>
          </div>
        )}

        {type === 'solution' && (
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 28 }}>{payload}</h2>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.65 }}>
              {SOLUTION_INFO[payload]?.summary ||
                'Proprietary platform engineered and operated by musign to power modern corporate sites and e-commerce.'}
            </p>
            {SOLUTION_INFO[payload]?.points && (
              <ul style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.8, paddingLeft: 20 }}>
                {SOLUTION_INFO[payload].points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            )}
            <div className="qe-ft">
              <span style={{ fontSize: 12, opacity: 0.6 }}>Built in-house by musign</span>
              <button
                type="button"
                className="gnb-cta"
                onClick={() => {
                  onSfx();
                  onClose();
                  onOpenEnquiry(payload);
                }}
              >
                Request demo →
              </button>
            </div>
          </div>
        )}

        {type === 'awards' && (
          <div>
            <h2 style={{ margin: '0 0 14px', fontSize: 26 }}>115 Design &amp; Development Awards</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {WORKS_DATA.filter((w) => w.award).map((w) => (
                <div
                  key={w.name}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{w.name}</div>
                  <div style={{ fontSize: 13, color: '#fde68a', marginTop: 4 }}>{w.award}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
