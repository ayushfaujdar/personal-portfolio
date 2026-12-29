import { useEffect, useState } from 'react';
import { CONTACT, ENQUIRY_SERVICES } from '../data/siteData';

export default function QuickEnquiryModal({ open, initialService, onClose, onSfx }) {
  const [step, setStep] = useState(0);
  const [fullBrief, setFullBrief] = useState(false);
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState('');
  const [services, setServices] = useState([]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

  useEffect(() => {
    if (open && initialService) {
      const matched = ENQUIRY_SERVICES.find((s) =>
        s.toLowerCase().includes(initialService.toLowerCase().slice(0, 4))
      );
      setServices(matched ? [matched] : [initialService]);
    }
  }, [open, initialService]);

  if (!open) return null;

  const resetAndClose = () => {
    if (sending) return;
    setSubmitted(false);
    setSendFailed(false);
    setStep(0);
    setError('');
    onClose();
  };

  const toggleService = (srv) => {
    onSfx();
    setServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const nextStep = () => {
    onSfx();
    if (step === 0) {
      if (!company.trim()) return setError('Please enter your business name.');
      if (!name.trim()) return setError('Please enter your name.');
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return setError('Please enter a valid email address.');
      }
    }
    if (step === 1 && services.length === 0) {
      return setError('Please choose at least one service.');
    }
    setError('');
    setStep((s) => Math.min(2, s + 1));
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`New website enquiry — ${company}`);
    const body = encodeURIComponent(
      [
        `Business: ${company}`,
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone / WhatsApp: ${phone}` : null,
        `Services: ${services.join(', ')}`,
        budget ? `Budget: ${budget}` : null,
        '',
        message || '(no extra details)',
      ].filter(Boolean).join('\n')
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const submitForm = async (e) => {
    e.preventDefault();
    onSfx();
    if (sending) return;
    if (!company.trim() || !name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStep(0);
      setError('Please add your business name, your name and a valid email.');
      return;
    }
    if (services.length === 0) {
      setStep(1);
      setError('Please choose at least one service.');
      return;
    }
    if (!consent) {
      setError('Please agree to the collection and use of your personal data.');
      return;
    }
    setError('');
    setSendFailed(false);
    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New website enquiry — ${company}`,
          _template: 'table',
          _captcha: 'false',
          Business: company,
          Name: name,
          Email: email,
          'Phone / WhatsApp': phone || '—',
          Services: services.join(', '),
          Budget: budget || '—',
          Message: message || '(no extra details)',
          _replyto: email,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || (data && data.success === false)) throw new Error('send failed');
      setSubmitted(true);
    } catch {
      setSendFailed(true);
      setError('Sending failed — your enquiry was NOT sent. Use the email button below instead.');
    } finally {
      setSending(false);
    }
  };

  const pct = submitted ? 100 : step === 0 ? 33 : step === 1 ? 66 : 90;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="qeH" onClick={resetAndClose}>
      <div className="qe-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="qe-hd">
          <div>
            <span className="eyebrow" style={{ margin: 0 }}>
              {fullBrief ? 'Full brief' : 'Quick note'}
            </span>
            <h2 id="qeH" style={{ margin: '4px 0 0', fontSize: 24 }}>
              {submitted ? 'Enquiry sent — thank you!' : 'Start a project'}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {!submitted && (
              <button
                type="button"
                className="sndp-chip"
                onClick={() => {
                  onSfx();
                  setFullBrief((b) => !b);
                }}
              >
                {fullBrief ? 'Quick note' : 'Full brief ↗'}
              </button>
            )}
            <button type="button" onClick={resetAndClose}>
              Close ✕
            </button>
          </div>
        </div>

        <div className="sndp-bar" style={{ marginBottom: 20 }}>
          <i style={{ width: `${pct}%` }} />
        </div>

        {submitted ? (
          <div>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.6 }}>
              Your enquiry has been emailed to Ayush ({CONTACT.email}). He usually
              replies within a day with a fixed price and a launch date. You can also
              DM {CONTACT.instagramHandle} on Instagram.
            </p>
            <div
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 14,
                padding: 18,
                fontSize: 14,
                lineHeight: 1.7,
              }}
            >
              <div>
                <strong>Business:</strong> {company} ({name})
              </div>
              <div>
                <strong>Services:</strong> {services.join(', ')}
              </div>
              {fullBrief && (
                <div>
                  <strong>Budget Range:</strong> {budget}
                </div>
              )}
              <div>
                <strong>Reply to:</strong> {email} {phone ? `· ${phone}` : ''}
              </div>
            </div>
            <div className="qe-ft">
              <span style={{ fontSize: 12, opacity: 0.6 }}>100% Complete</span>
              <button type="button" className="gnb-cta" onClick={resetAndClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submitForm}>
            <div className="qe-steps">
              {['01 Your business', '02 Services', '03 Message'].map((lbl, idx) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => {
                    if (idx < step) setStep(idx);
                  }}
                  className={`qe-step-pill ${step === idx ? 'is-on' : ''}`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {step === 0 && (
              <div>
                <p style={{ marginTop: 0, color: 'rgba(255,255,255,0.72)' }}>
                  Start with your business name. Tell me who I’d be working with.
                </p>
                <div className="qe-fields">
                  <div className="qe-field">
                    <label htmlFor="qe-company">Business name *</label>
                    <input
                      id="qe-company"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Sunny Beauty Salon"
                    />
                  </div>
                  <div className="qe-field">
                    <label htmlFor="qe-name">Your name *</label>
                    <input
                      id="qe-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="qe-field">
                    <label htmlFor="qe-email">Email *</label>
                    <input
                      id="qe-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your email"
                    />
                  </div>
                  <div className="qe-field">
                    <label htmlFor="qe-phone">Phone / WhatsApp</label>
                    <input
                      id="qe-phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone or WhatsApp number"
                    />
                  </div>
                  {fullBrief && (
                    <div className="qe-field full">
                      <label htmlFor="qe-budget">Estimated Budget</label>
                      <input
                        id="qe-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="e.g. ₹7,999 website / $499"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <p style={{ marginTop: 0, color: 'rgba(255,255,255,0.72)' }}>
                  What would you like me to build?
                </p>
                <div className="qe-chips">
                  {ENQUIRY_SERVICES.map((srv) => (
                    <button
                      key={srv}
                      type="button"
                      className={`qe-chip ${services.includes(srv) ? 'is-selected' : ''}`}
                      onClick={() => toggleService(srv)}
                    >
                      {srv}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="qe-field full">
                  <label htmlFor="qe-msg">Tell me about your business and what you need.</label>
                  <textarea
                    id="qe-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What you sell, your city, when you want to launch, any reference links..."
                  />
                </div>
                <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13 }}>
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>I agree to the collection and use of my personal data (required)</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowPrivacy((v) => !v)}
                  style={{ alignSelf: 'flex-start', fontSize: 12, color: '#2ebd85', textDecoration: 'underline' }}
                >
                  {showPrivacy ? 'Hide privacy details' : 'Read the full text'}
                </button>
                {showPrivacy && (
                  <div
                    style={{
                      fontSize: 12,
                      lineHeight: 1.6,
                      color: 'rgba(255,255,255,0.65)',
                      background: 'rgba(255,255,255,0.04)',
                      padding: 12,
                      borderRadius: 10,
                    }}
                  >
                    Your business name, name, email, phone, selected services and project details are
                    used only to reply to your enquiry with a price and plan. Nothing is shared.
                  </div>
                )}
              </div>
            )}

            {error && <p className="qe-err" role="alert">{error}</p>}
            {sendFailed && (
              <button type="button" className="pill-btn" onClick={mailtoFallback}>
                Send via your email app instead →
              </button>
            )}

            <div className="qe-ft">
              <button
                type="button"
                className="pill-btn"
                disabled={step === 0}
                style={{ opacity: step === 0 ? 0.35 : 1 }}
                onClick={() => {
                  onSfx();
                  setError('');
                  setStep((s) => Math.max(0, s - 1));
                }}
              >
                ← Back
              </button>

              {step < 2 ? (
                <button type="button" className="gnb-cta" onClick={nextStep}>
                  Next →
                </button>
              ) : (
                <button type="submit" className="gnb-cta" disabled={sending}>
                  {sending ? 'Sending…' : 'Send enquiry →'}
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
