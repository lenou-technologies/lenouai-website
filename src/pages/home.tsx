import { Link } from 'wouter';
import { Shell, APPS, STORES } from '@/components/site';
import { config, usePageMeta } from '@/lib/site';

type App = {
  id: string; name: string; icon: string; bordered?: boolean; who: string; text: string;
  points: string[]; where: string; stores: { appStore: string; googlePlay: string }; href: string; button: string;
};

const APP_LIST: App[] = [
  {
    id: 'lenouai', name: 'LeNouAI', icon: '/apps/lenouai.png', bordered: true,
    who: 'For busy people and small business owners',
    text: 'Your AI life assistant. Keep your plans, money, business records and receipts in one calm place, with Nori, an assistant that helps you organize what you enter.',
    points: ['Daily planning and tasks', 'Personal and business money you enter yourself', 'Receipts and voice notes'],
    where: 'iPhone, iPad and Android', stores: STORES.lenouai, href: APPS.lenouai, button: 'Visit app.lenouai.com',
  },
  {
    id: 'lenoupos', name: 'LeNouPOS', icon: '/apps/lenoupos.png',
    who: 'For nail salons, spas and hair salons',
    text: "The salon's front desk, break room and team in one app: check-in, fair turns, appointments, checkout and payroll.",
    points: ['Fair turns on a break-room iPad', 'Online booking and a salon website', 'Technician app with daily earnings'],
    where: 'iPad and iPhone · Staff app on Android · Plans from $199 a month', stores: STORES.lenoupos, href: APPS.lenoupos, button: 'Visit pos.lenouai.com',
  },
  {
    id: 'mylenou', name: 'MyLeNou', icon: '/apps/mylenou.png',
    who: 'For guests of salons that use LeNouPOS',
    text: 'Your salon in your pocket. Book a visit, check in when you arrive, and see your points, balance and past visits in one place.',
    points: ['Book, move or cancel appointments', 'Scan to check in at the salon', 'Points, balance and e-gifts'],
    where: 'iPhone and Android', stores: STORES.mylenou, href: APPS.mylenou, button: 'Visit my.lenouai.com',
  },
];

export default function Home() {
  usePageMeta('/');
  return (
    <Shell>
      <section className="band home-hero" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="eyebrow light reveal">{config.legalCompanyName} · Edmond, Oklahoma</p>
          <h1 id="hero-title" className="display-xl reveal d1">Thoughtful apps for busy lives, and for the salons that care for them.</h1>
          <p className="lede reveal d2">We make three apps that work together: LeNouAI for your day, LeNouPOS for the salon front desk, and MyLeNou for salon guests.</p>
          <div className="cta-row reveal d3">
            <a href="#apps" className="btn btn-gold" data-testid="link-hero-apps">See Our Apps</a>
            <Link href="/contact" className="btn btn-outline-light" data-testid="link-hero-contact">Contact Us</Link>
          </div>
        </div>
      </section>

      <section id="apps" className="section" aria-labelledby="apps-title" style={{ scrollMarginTop: 76 }}>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Our Apps</p>
            <h2 id="apps-title" className="display-md">One family, three apps.</h2>
          </div>
          <div className="app-grid">
            {APP_LIST.map(a => (
              <article key={a.id} className="app-card" aria-labelledby={`app-${a.id}`} data-testid={`card-app-${a.id}`}>
                <img src={a.icon} alt={`${a.name} app icon`} width={72} height={72} className={a.bordered ? 'app-icon bordered' : 'app-icon'} />
                <div>
                  <h3 id={`app-${a.id}`}>{a.name}</h3>
                  <p className="app-for">{a.who}</p>
                </div>
                <p>{a.text}</p>
                <ul>{a.points.map(p => <li key={p}>{p}</li>)}</ul>
                <p className="app-where">{a.where}</p>
                <p className="app-stores">
                  <a href={a.stores.appStore} className="text-link" data-testid={`link-app-store-${a.id}`}>App Store</a>
                  <span aria-hidden="true"> · </span>
                  <a href={a.stores.googlePlay} className="text-link" data-testid={`link-google-play-${a.id}`}>Google Play</a>
                </p>
                <a href={a.href} className="btn btn-primary" data-testid={`link-app-${a.id}`}>{a.button}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="together-title" style={{ paddingBottom: '4.5rem' }}>
        <div className="together">
          <div>
            <h2 id="together-title">Built to work together</h2>
            <p>A salon runs on LeNouPOS. Its guests book and pay in MyLeNou. The owner keeps the rest of life in order with LeNouAI.</p>
          </div>
          <div>
            <h3>Salon to guest</h3>
            <p>A booking made in MyLeNou lands on the salon's LeNouPOS appointment book right away, and the guest's points follow every visit.</p>
          </div>
          <div>
            <h3>One support line</h3>
            <p>Whichever app you use, the same LeNou team answers the phone and your texts.</p>
          </div>
        </div>
      </section>

      <section className="about-band section" aria-labelledby="about-title">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">About</p>
            <h2 id="about-title" className="display-md">Made in a real salon.</h2>
          </div>
          <div>
            <p>{config.legalCompanyName} is a small software company in Edmond, Oklahoma. Our team also runs a head spa and nail salon, so every feature is used at a real front desk before it reaches yours.</p>
            <p>We keep our apps simple, calm and fair: clear prices, no surprise fees, and your data kept private.</p>
            <Link href="/about" className="text-link" data-testid="link-home-about">More about us</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="wrap contact-row">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="display-md">Talk to us.</h2>
            <p className="lede" style={{ marginTop: '.8rem' }}>Questions about an app, a salon plan or a partnership. We answer from 9 AM to 5 PM Central Time.</p>
          </div>
          <div className="phone-card">
            <p className="label">Call or text</p>
            <a href={`tel:${config.supportPhone}`} className="big" data-testid="link-home-phone">{config.supportPhoneDisplay}</a>
            <p className="label">{config.supportPhoneWords}</p>
          </div>
          <div className="mail-card">
            <p className="label">Email</p>
            <a href={`mailto:${config.generalEmail}`} className="text-link big" data-testid="link-home-email">{config.generalEmail}</a>
            <Link href="/support" className="text-link" style={{ marginTop: '.8rem' }} data-testid="link-home-support">Go to Support</Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
