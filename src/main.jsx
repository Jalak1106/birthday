import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const coupons = [
  ['🎁','Best Friend Like Me Pass','Because having a best friend like me is already a gift… but unfortunately, you get 24 more! 😄','Redeem this pass once. Yes, even my friendship comes with a coupon.'],
  ['🥪','Subway Party','One Subway party together your choice of sub!','Pick your sub and let’s plan the party.'],
 ['👑','Your Birthday, Your Rules','It’s your birthday, so today we do whatever you want, and I promise to listen without arguing!','Your wish is my command today. Enjoy this VIP power while it lasts! 😂👑'],
['🗣️','Unlimited Gossips','Unlimited gossip sessions with your favourite gossip partner (ME, obviously!).','Spill the coffee, share every detail and don’t you dare say “I’ll tell you later”! 😂☕'],
  ['🍽️','Dinner Party','One dinner party together. Good food and better company!','Let’s decide the place whenever you want.'],
  ['☕','Coffee Party','One coffee party. Caffeine and conversations included.','Redeem when you need a coffee break.'],
  ['🎨','One Painting for You','One handmade painting created specially for you, exactly as you wish!','Your idea, your theme, my creativity. No complaints allowed, only appreciation! 😂🎨'],
['🏆','You Win the Argument','You win one argument even if you are 100% wrong. I will accept defeat dramatically!','Enjoy your victory, Mr. Jiddi! Don’t think you’ll win every time! 😂👑'],
  ['🧠','Free Advice Pass','One honest advice session whenever you need guidance.','I’ll give you my best advice. Following it is entirely your responsibility! 😂'],
  ['🤫','Secret Keeper Pass','Your secrets are always safe with me.','Your secrets are safe here. Your trust is always welcome! 🤫💙'],
  ['😄','Unlimited Bakwaas','Unlimited nonsense talks with absolutely no productive outcome.','No topic required. Just start talking.'],
  ['🧾','One Excuse Accepted','One excuse accepted without any questions or explanations.','You’re getting a free pass this time. Don’t make it a habit! 😂'],
  ['🙉','No-Lecture Pass','One full situation where I’ll listen without giving you a lecture.','I’ll listen first. No lecture, promise.'],
  ['🌶️','Unlimited Pani Puri','A pani puri treat with unlimited rounds of fun!','Since I can’t eat more than 20 at a time, we might need 2–3 rounds. 😂🌶️'],
  ['🍔','You Pick the Food','You choose what you want to eat. I won’t reject any suggestion this time.','Your choice, within a reasonable budget.'],
  ['🌟','VIP Treatment','Enjoy one full day of VIP treatment from J.','Today, you’re the VIP. Don’t expect this treatment every day! 😂👑'],
  ['♾️','Lifetime Bestiiiii Code','A lifetime promise of loyalty, support and friendship.','No expiry. No renewal fee. No cancellation.'],
 ['💻','One Project Pass','Just share your idea, and I promise to give it my 100%!','Your idea, my full effort. Let’s make it happen! 💻✨'],
  ['🎮','Gaming Pass','Pick a game, teach me the basics, and then let’s play together!','I already know you’re good at gaming, but give me a fair chance to learn before you defeat me! 😂🎮'],
 ['🎬','Movie / Series Recommender','Get 5 movie or 2 series recommendations whenever boredom hits!','Just tell me your mood, and I’ll find something worth watching. 🍿'],
  ['😇','Anger-Control News Pass','I’ll listen to all your news, even the ones that make me want to scream!','No anger, no drama, just me listening like the most peaceful person alive. 😂😇'],
  ['💡','Interesting Ideas Pass','I’ll come up with fun, crazy and interesting things for us to try!','Get ready for some random plans. Boring ideas are strictly banned! 😂✨'],
  ['🗺️','Spontaneous Plan Pass','One spontaneous plan or outing together. Let’s do something different!','We’ll pick something fun that works for both of us.'],
  ['🧠','Problem Solver Pass','Bring me any problem, and I’ll help you figure it out.','Solutions guaranteed? No. Full brainstorming and unnecessary overthinking? Absolutely! 😂'],]
const terms = [
  'All 24 coupons are valid for 12 months from the birthday date.',
  'Each coupon can be redeemed only once.',
 'Food and coffee plans must be informed at least 24 hours in advance, and yes, physical presence is compulsory. Virtual appearances are NOT accepted. 😂 Since you’re not here right now, don’t worry the validity will be extended until we can finally make these plans happen! 💙',
  'The Lifetime Bestiii Code is permanent. No expiry. No negotiations.',
];

function readRedeemed() {
  try { return new Set(JSON.parse(localStorage.getItem('birthdayCouponsRedeemed') || '[]')); }
  catch { return new Set(); }
}

function App() {
  // Page 0 is the birthday cover, page 1 is terms, pages 2–25 are coupons.
  const [page, setPage] = useState(0);
  const [redeemed, setRedeemed] = useState(readRedeemed);
  const [turn, setTurn] = useState('');
  const [notice, setNotice] = useState('');
  const turning = useRef(false);
  const couponIndex = page - 2;

  function turnPage(direction) {
    if (direction > 0 && page === 2 && !redeemed.has(0)) {
      setNotice('bestie-court');
      return;
    }
    if (direction > 0 && page === 3 && !redeemed.has(1)) {
      setNotice('subway-surprise');
      return;
    }
    const next = Math.max(0, Math.min(coupons.length + 1, page + direction));
    if (next === page || turning.current) return;
    setNotice('');
    turning.current = true;
    setTurn(direction > 0 ? 'turn-next' : 'turn-prev');
    window.setTimeout(() => {
      setPage(next);
      setTurn('');
      turning.current = false;
    }, 300);
  }

  function redeem() {
    if (redeemed.has(couponIndex)) return;
    const next = new Set(redeemed);
    next.add(couponIndex);
    setRedeemed(next);
    localStorage.setItem('birthdayCouponsRedeemed', JSON.stringify([...next]));
    setNotice('');
  }

  return <main className="diary">
    <header className="diary-heading"><span>Best friend edition</span><span>24 · birthday special</span></header>
    <section className="book" aria-label="Birthday coupon diary">
      <div className="book-spine" aria-hidden="true" />
      <article className={`paper ${turn}`} key={page}>
        {page === 0 ? <div className="cover page-content">
          <div className="eyebrow">A little birthday surprise for favourite jugadi dosi! 😂💙</div>
          <h1>Happy Birthday,<span>Bestii!</span></h1>
          <div className="age">24</div>
          <p>You're 24 now, so here are 24 little surprises just for you! 😂 I've made this coupon diary filled with fun, treats and a little bit of my usual bakwaas. Each coupon can be redeemed once, so use them wisely!!</p>
          <div className="cover-note">Valid for 12 months · No Excuse · No complains</div>
          <div className="turn-prompt">Turn the page to see the coupon rules</div>
        </div> : page === 1 ? <div className="terms-page page-content">
          <div className="eyebrow">A tiny bit of fine print</div>
          <h1>Terms &amp;<br />Conditions</h1>
          <p className="terms-intro">A few friendly rules before the fun begins:</p>
          <ol>{terms.map((term) => <li key={term}>{term}</li>)}</ol>
          <p className="joke">By opening this book, you accept that your best friend is always right. (Mostly.) 😄</p>
          <div className="turn-prompt">Your coupons are waiting on the next page</div>
        </div> : <CouponPage coupon={coupons[couponIndex]} index={couponIndex} redeemed={redeemed.has(couponIndex)} onRedeem={redeem} />}
      </article>
      <div className="page-count">{page === 0 ? 'Birthday edition' : page === 1 ? 'Terms & conditions' : `Coupon ${String(couponIndex + 1).padStart(2, '0')} of 24`}</div>
    </section>
    <nav className="page-nav" aria-label="Diary navigation">
      <button onClick={() => turnPage(-1)} disabled={page === 0 || Boolean(turn)}>← Previous page</button>
      <button onClick={() => turnPage(1)} disabled={page === coupons.length + 1 || Boolean(turn)}>Next page →</button>
    </nav>
    {notice && <div className="popup-backdrop" role="presentation" onClick={() => setNotice('')}>
      <section className="bestie-popup" role="alertdialog" aria-modal="true" aria-labelledby="popup-title" onClick={(event) => event.stopPropagation()}>
        <div className="popup-sparkle" aria-hidden="true">🚨</div>
        {notice === 'subway-surprise' ? <>
          <h2 id="popup-title">SURPRISE, BESTIE! 😂</h2>
          <p>You thought this was a new Subway treat? Well, plot twist! We already had our Subway party on your birthday, but guess what? SORRY, it’s officially included in these 24 gifts! So this coupon is MANDATORY to redeem. No escaping, no skipping, no excuses. Our Subway memories deserve an official coupon too! 🥪💗</p>
        </> : <>
          <h2 id="popup-title">Hold on, Bestie! 😂</h2>
          <p>You cannot proceed to the next coupon without redeeming your <strong>BEST FRIEND LIKE ME PASS!</strong> It’s compulsory, non-negotiable and officially approved by the Bestie Court. No skipping, no excuses! Redeem first, then continue. Hehe! 💗</p>
        </>}
        <button className="popup-button" onClick={() => setNotice('')}>Okay, okay! 😅</button>
      </section>
    </div>}
    <footer className="diary-footer">Made with friendship ♥</footer>
  </main>;
}

function CouponPage({ coupon, index, redeemed, onRedeem }) {
  return <div className={`coupon page-content ${redeemed ? 'redeemed' : ''}`}>
    <div className="ticket-no">COUPON {String(index + 1).padStart(2, '0')} / 24</div>
    <div className="coupon-icon" aria-hidden="true">{coupon[0]}</div>
    <h1>{coupon[1]}</h1>
    <div className="voucher"><div className="voucher-label">Birthday treat · No. {String(index + 1).padStart(2, '0')}</div><p>{coupon[2]}</p><div className="fine">{coupon[3]}</div>{redeemed && <div className="used-stamp">USED</div>}</div>
    <button className={`redeem ${redeemed ? 'done' : ''}`} onClick={onRedeem} disabled={redeemed}>{redeemed ? '✓ Already redeemed' : 'Redeem this coupon'}</button>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
