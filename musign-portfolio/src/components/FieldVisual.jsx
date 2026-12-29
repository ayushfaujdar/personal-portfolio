// Field-relevant CSS UI mockups — every visual shows the actual thing
// being sold (a store, a chat, a calendar...), never random stock people.
const BARS = [42, 68, 54, 82, 63, 95, 74];

function Frame({ url, children }) {
  return (
    <div className="fv-frame">
      <div className="fv-bar">
        <i /><i /><i />
        <span>{url}</span>
      </div>
      <div className="fv-body">{children}</div>
    </div>
  );
}

const VISUALS = {
  website: () => (
    <Frame url="yoursalon.com">
      <div className="fv-nav"><b>YOUR SALON</b><span>Services&nbsp;&nbsp;Prices&nbsp;&nbsp;Gallery</span><em>Book now</em></div>
      <h4>Look good.<br />Book in 30 seconds.</h4>
      <div className="fv-row"><span>Haircut · ₹499</span><span>Balayage · ₹2,999</span><span>Spa · ₹1,499</span></div>
      <div className="fv-cta">Book appointment →</div>
      <p className="fv-note">★ 4.9 · Open till 9 PM · 2 min away</p>
    </Frame>
  ),
  ecommerce: () => (
    <Frame url="yourstore.com/shop">
      <div className="fv-nav"><b>YOUR STORE</b><span>New&nbsp;&nbsp;Best sellers</span><em>Cart · 2</em></div>
      <div className="fv-products">
        {[['Vitamin C Serum', '₹899'], ['Hair Oil', '₹549'], ['Face Wash', '₹399'], ['Sunscreen', '₹649']].map(([n, p]) => (
          <div key={n} className="fv-product"><div className="fv-thumb" /><b>{n}</b><span>{p}</span><em>Add +</em></div>
        ))}
      </div>
      <div className="fv-cta">Checkout · ₹1,448 →</div>
    </Frame>
  ),
  chatbot: () => (
    <Frame url="yoursite.com · AI assistant">
      <div className="fv-chat">
        <p className="fv-bubble is-user">Hi, price for bridal makeup?</p>
        <p className="fv-bubble">Bridal makeup starts at ₹11,999, including a trial session. Want me to check dates for you?</p>
        <p className="fv-bubble is-user">Yes, 14 Feb please</p>
        <p className="fv-bubble">14 Feb has 2 slots left — 10 AM and 2 PM. I&apos;ve sent your enquiry to the team ✓</p>
      </div>
      <p className="fv-note">● Answered instantly · 2:14 AM · enquiry captured</p>
    </Frame>
  ),
  booking: () => (
    <Frame url="yoursalon.com/book">
      <h4>Pick a slot</h4>
      <div className="fv-days">{['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15'].map((d, i) => <span key={d} className={i === 1 ? 'is-on' : ''}>{d}</span>)}</div>
      <div className="fv-slots">{['10:00', '11:30', '1:00', '3:30', '5:00', '6:30'].map((s, i) => <span key={s} className={i === 3 ? 'is-on' : i === 0 ? 'is-off' : ''}>{s}</span>)}</div>
      <div className="fv-cta">Confirm booking →</div>
      <p className="fv-note">✓ Reminder sent on WhatsApp automatically</p>
    </Frame>
  ),
  automation: () => (
    <Frame url="automation · live">
      <div className="fv-flow">
        <div><b>New enquiry</b><span>Website form</span></div><i>→</i>
        <div><b>Instant alert</b><span>Your WhatsApp</span></div><i>→</i>
        <div><b>Follow-up</b><span>Day 2 + Day 5</span></div><i>→</i>
        <div><b>Review request</b><span>After the visit</span></div>
      </div>
      <p className="fv-note">Runs itself — every enquiry, every time, no one forgotten</p>
    </Frame>
  ),
  care: () => (
    <Frame url="care plan · this month">
      <div className="fv-stats">
        <div><b>99.9%</b><span>Uptime</span></div>
        <div><b>0.8s</b><span>Load time</span></div>
        <div><b>12</b><span>Updates done</span></div>
      </div>
      <div className="fv-chart">{BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      <p className="fv-note">✓ Prices updated · ✓ Offer banner live · ✓ Backup saved</p>
    </Frame>
  ),
  discovery: () => (
    <Frame url="research · your business">
      <h4>What we learn first</h4>
      <ul className="fv-list">
        <li>✓ Your best-selling services &amp; prices</li>
        <li>✓ What competitors charge nearby</li>
        <li>✓ What customers ask in your DMs</li>
        <li>✓ The one action your site must drive</li>
      </ul>
    </Frame>
  ),
  design: () => (
    <Frame url="design · homepage draft">
      <div className="fv-wire"><i className="w-hero" /><i /><i /><i className="w-wide" /></div>
      <div className="fv-swatches"><i style={{ background: '#0B6B4A' }} /><i style={{ background: '#8FD3B2' }} /><i style={{ background: '#141A17' }} /><i style={{ background: '#F5F7F4' }} /><span>Your brand colours, your photos</span></div>
      <p className="fv-note">You approve the design before I build anything</p>
    </Frame>
  ),
  build: () => (
    <Frame url="build · days 4–6">
      <pre className="fv-code">{`✓ Pages built — home, services, gallery
✓ Booking + WhatsApp connected
✓ Google Maps, hours, reviews added
✓ Tested on real phones
✓ Speed checked — loads under 1s`}</pre>
    </Frame>
  ),
  launch: () => (
    <Frame url="yourbusiness.com · LIVE">
      <h4>🚀 You&apos;re live.</h4>
      <ul className="fv-list">
        <li>✓ On your own domain</li>
        <li>✓ Enquiries land on your WhatsApp</li>
        <li>✓ Google can find you now</li>
        <li>✓ Care plan keeps it updated</li>
      </ul>
    </Frame>
  ),
  google: () => (
    <Frame url="google · “salon near me”">
      <div className="fv-search">salon near me ⌕</div>
      <div className="fv-result is-top"><b>Your Salon — Book Online</b><span>yoursalon.com · ★ 4.9 (312) · Open till 9 PM</span></div>
      <div className="fv-result"><b>Competitor listing</b><span>Instagram only · no prices · DM to book</span></div>
      <p className="fv-note">A real website is what gets picked first</p>
    </Frame>
  ),
  clock: () => VISUALS.booking(),
  person: () => (
    <Frame url="working with Ayush">
      <div className="fv-chat">
        <p className="fv-bubble is-user">Can we change the price list?</p>
        <p className="fv-bubble">Done — updated on the site just now ✓ Anything else?</p>
      </div>
      <p className="fv-note">You talk to the person who builds it. No hand-offs.</p>
    </Frame>
  ),
  cost: () => (
    <Frame url="fixed price · agreed upfront">
      <ul className="fv-list">
        <li>Website design <b>₹7,999 / $499</b></li>
        <li>E-commerce store <b>₹14,999 / $799</b></li>
        <li>AI chatbot <b>₹9,999</b> · Booking <b>included</b></li>
        <li>Care plan <b>₹999/mo</b>, cancel anytime</li>
      </ul>
      <p className="fv-note">The price we agree is the price you pay</p>
    </Frame>
  ),
  instagram: () => (
    <Frame url="instagram vs your website">
      <div className="fv-vs">
        <div><b>Instagram</b><span>Reach changes</span><span>Bookings in messy DMs</span><span>Not on Google</span></div>
        <div className="is-win"><b>Your website</b><span>You own it</span><span>Books while you sleep</span><span>Found on Google</span></div>
      </div>
    </Frame>
  ),
};

export default function FieldVisual({ type, className = '' }) {
  const render = VISUALS[type] || VISUALS.website;
  return <div className={`fv ${className}`} aria-hidden="true">{render()}</div>;
}
