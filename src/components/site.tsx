import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { config, has } from '@/lib/site';

/** Company name with the LN monogram, as on the LeNou app icons. */
export function Brand() {
  return (
    <span className="brand">
      <img src="/ln-mark.png" alt="" width={40} height={40} />
      <span className="brand-name">LeNou Technologies</span>
    </span>
  );
}

const NAV = [ ['/#apps', 'Our Apps'], ['/about', 'About'], ['/support', 'Support'], ['/contact', 'Contact'] ] as const;

export function Header() {
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [loc]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);
  // "Our Apps" is a section of the home page, so it is a plain link (wouter would drop the #apps part).
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" data-testid="link-home-brand" aria-label="LeNou Technologies home"><Brand /></Link>
        <nav aria-label="Primary" className="nav-desktop">
          <ul>
            {NAV.map(([h, l]) => (
              <li key={h}><a href={h} className="nav-link" aria-current={loc === h ? 'page' : undefined} data-testid={`link-nav-${l.toLowerCase().replace(' ', '-')}`}>{l}</a></li>
            ))}
          </ul>
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(o => !o)} data-testid="button-menu">
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={open ? 'burger open' : 'burger'} aria-hidden="true"><i /><i /></span>
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" className={open ? 'nav-mobile open' : 'nav-mobile'} hidden={!open}>
        <ul className="wrap">
          {NAV.map(([h, l], i) => (
            <li key={h} style={{ animationDelay: `${i * 50}ms` }}><a href={h} className="nav-m-link" aria-current={loc === h ? 'page' : undefined} onClick={() => setOpen(false)} data-testid={`link-mnav-${l.toLowerCase().replace(' ', '-')}`}>{l}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export const APPS = {
  lenouai: 'https://app.lenouai.com',
  lenoupos: 'https://pos.lenouai.com',
  mylenou: 'https://my.lenouai.com',
  mylenouAppStore: 'https://apps.apple.com/app/id6837877881',
};

// Store pages of the three apps (all three on the App Store and Google Play since 01/01/2027).
export const STORES = {
  lenouai: { appStore: 'https://apps.apple.com/app/id6828647875', googlePlay: 'https://play.google.com/store/apps/details?id=com.lenouai.app' },
  lenoupos: { appStore: 'https://apps.apple.com/app/id6834465625', googlePlay: 'https://play.google.com/store/apps/details?id=com.lenouai.pos' },
  mylenou: { appStore: APPS.mylenouAppStore, googlePlay: 'https://play.google.com/store/apps/details?id=com.lenouai.mylenou' },
};

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <Brand />
          <p className="footer-legal" data-testid="text-footer-legal">&copy; {year} {config.legalCompanyName}. All rights reserved.</p>
        </div>
        <nav aria-labelledby="f-apps" className="footer-col">
          <h2 id="f-apps">Apps</h2>
          <ul>
            <li><a href={APPS.lenouai} data-testid="link-footer-lenouai">LeNouAI</a></li>
            <li><a href={APPS.lenoupos} data-testid="link-footer-lenoupos">LeNouPOS</a></li>
            <li><a href={APPS.mylenou} data-testid="link-footer-mylenou">MyLeNou</a></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-co" className="footer-col">
          <h2 id="f-co">Company</h2>
          <ul>
            <li><Link href="/about" data-testid="link-footer-about">About</Link></li>
            <li><Link href="/support" data-testid="link-footer-support">Support</Link></li>
            <li><Link href="/contact" data-testid="link-footer-contact">Contact</Link></li>
            <li><Link href="/privacy" data-testid="link-footer-privacy">Privacy Policy</Link></li>
            <li><Link href="/terms" data-testid="link-footer-terms">Terms of Service</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}

export function Pending({ children = 'Pending — to be provided by the owner' }: { children?: ReactNode }) {
  return <span className="pending" data-testid="status-pending">{children}</span>;
}

export function EmailValue({ value, testId }: { value: string; testId: string }) {
  if (!has(value)) return <Pending>Email address pending — not yet configured</Pending>;
  return <a href={`mailto:${value}`} className="text-link" data-testid={testId}>{value}</a>;
}

/** The support number: one link that calls on a phone, with the "LENOU" spelling beside it. */
export function PhoneValue({ testId }: { testId: string }) {
  if (!has(config.supportPhone)) return <Pending>Phone number pending — not yet configured</Pending>;
  return (
    <span>
      <a href={`tel:${config.supportPhone}`} className="text-link" data-testid={testId}>{config.supportPhoneDisplay}</a>
      {' '}<span className="fine">({config.supportPhoneWords})</span>
    </span>
  );
}

/** Shown wherever the number invites a text (carrier rules for a "text us" call to action). */
export function SmsNote() {
  return (
    <p className="fine">
      Text us for help with LeNou products. Message frequency varies with your questions. Message and data rates may apply.
      Reply STOP to stop texts from us, or HELP for help. We do not share your number for marketing. See our{' '}
      <Link href="/privacy" className="text-link">Privacy Policy</Link> and <Link href="/terms" className="text-link">Terms</Link>.
    </p>
  );
}

export function TextValue({ value, label }: { value: string; label: string }) {
  return has(value) ? <span>{value}</span> : <Pending>{label}</Pending>;
}

export function Verify({ children }: { children: ReactNode }) {
  return (
    <aside className="verify" role="note">
      <strong>Requires owner verification</strong>
      <span>{children}</span>
    </aside>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero band">
      <div className="wrap narrow">
        <p className="eyebrow light reveal">{eyebrow}</p>
        <h1 className="display-lg reveal d1">{title}</h1>
        {children && <div className="lede reveal d2">{children}</div>}
      </div>
    </section>
  );
}
