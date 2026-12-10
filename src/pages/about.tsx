import { Link } from 'wouter';
import { Shell, PageHero, APPS } from '@/components/site';
import { config, usePageMeta } from '@/lib/site';

export default function About() {
  usePageMeta('/about');
  return (
    <Shell>
      <PageHero eyebrow="About" title="Made in a real salon.">
        <p>{config.legalCompanyName} is a small software company in Edmond, Oklahoma. We build apps for busy people and for the salons that care for them.</p>
      </PageHero>
      <div className="wrap narrow prose-block">
        <section aria-labelledby="story">
          <h2 id="story">Why we build</h2>
          <p>Our team also runs a head spa and nail salon, so we know how a busy day at the front desk feels. Every feature is used at a real front desk before it reaches yours.</p>
        </section>
        <section aria-labelledby="apps">
          <h2 id="apps">Our apps</h2>
          <dl className="values">
            <div><dt><a href={APPS.lenouai} className="text-link">LeNouAI</a></dt><dd>An AI life assistant for planning, money you enter yourself, business records and receipts.</dd></div>
            <div><dt><a href={APPS.lenoupos} className="text-link">LeNouPOS</a></dt><dd>The point of sale and turn system for nail salons, spas and hair salons.</dd></div>
            <div><dt><a href={APPS.mylenou} className="text-link">MyLeNou</a></dt><dd>The app for guests of salons that use LeNouPOS: booking, check-in, points and balance.</dd></div>
          </dl>
        </section>
        <section aria-labelledby="values">
          <h2 id="values">What guides the work</h2>
          <dl className="values">
            <div><dt>Simple</dt><dd>Plain words, calm screens, and only the features that really help.</dd></div>
            <div><dt>Fair</dt><dd>Clear prices and no surprise fees.</dd></div>
            <div><dt>Private</dt><dd>Your data is kept private. See our <Link href="/privacy" className="text-link">Privacy Policy</Link>.</dd></div>
          </dl>
        </section>
        <section aria-labelledby="company" className="company-card" data-testid="section-company">
          <p className="eyebrow">Company</p>
          <h2 id="company">{config.legalCompanyName}</h2>
          <dl>
            <div><dt>Based in</dt><dd>Edmond, Oklahoma</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${config.generalEmail}`} className="text-link">{config.generalEmail}</a></dd></div>
            <div><dt>Phone (call or text)</dt><dd><a href={`tel:${config.supportPhone}`} className="text-link">{config.supportPhoneDisplay}</a></dd></div>
          </dl>
        </section>
      </div>
    </Shell>
  );
}
