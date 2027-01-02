import { Link } from 'wouter';
import { Shell, PageHero, EmailValue, PhoneValue, SmsNote, APPS, STORES } from '@/components/site';
import { config, usePageMeta } from '@/lib/site';

// LeNouAI answers kept from the earlier lenouai.com/support page (the App Store and
// Google Play listings of LeNouAI point here).
const LENOUAI_FAQ = [
  ['Where can I get LeNou AI?', 'On iPhone and iPad from the App Store, and on Android from Google Play.'],
  ['Does LeNou AI connect to my bank?', 'LeNou AI is designed around information you enter manually. It does not offer direct bank connectivity, and it is not a bank or financial institution.'],
  ['Does LeNou AI give financial or tax advice?', 'No. LeNou AI is an organization and productivity tool. Any information from the AI assistant is general and should not be treated as professional financial, investment, tax, or legal advice.'],
  ['What is my AI assistant called?', 'You choose your assistant\'s name during account setup, rather than use a single default name shared by every user.'],
];

export default function Support() {
  usePageMeta('/support');
  return (
    <Shell>
      <PageHero eyebrow="Support" title="How can we help?">
        <p>One team supports every LeNou app: LeNouAI, LeNouPOS and MyLeNou. Call or text us, or send an email, and tell us which app you use.</p>
      </PageHero>
      <div className="wrap prose-block">
        <section aria-labelledby="s-contact" className="company-card">
          <h2 id="s-contact">Contacting support</h2>
          <div className="contact-row">
            <div>
              <p><strong>Call or text:</strong> <PhoneValue testId="link-phone-support" /></p>
              <p><strong>Email:</strong> <EmailValue value={config.supportEmail} testId="link-email-support" /></p>
              <p><strong>Hours:</strong> 9 AM to 5 PM Central Time</p>
            </div>
            <div>
              <div className="sms-note"><SmsNote /></div>
              <p className="fine">For a technical problem, include your device model, its software version, the app you use, and a short description of what happened. Never include passwords, payment information, financial records, full account numbers, or other sensitive information in an ordinary email or text.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="s-apps">
          <h2 id="s-apps">Help for each app</h2>
          <div className="help-grid">
            <article id="lenouai" className="help-card" aria-labelledby="h-lenouai" data-testid="help-lenouai">
              <div className="help-head"><img src="/apps/lenouai.png" alt="" width={48} height={48} style={{ border: '1px solid hsl(var(--border))' }} /><h3 id="h-lenouai">LeNouAI</h3></div>
              <div className="faq">
                {LENOUAI_FAQ.map(([q, a], i) => (
                  <details key={i} data-testid={`faq-${i}`}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
              <h4 id="s-sub">Subscriptions</h4>
              <p>Purchases made through the Apple App Store or Google Play are managed and cancelled through the account settings of that store. Billing questions about the app itself can be sent to support.</p>
              <h4 id="s-del">Account deletion</h4>
              <p>You can delete your account at any time in the app: Settings → Privacy &amp; Security → Delete Account. You can delete it now, or in 7 days (you can cancel during those 7 days). When deletion is complete, we send a confirmation to your sign-in email address. If you can no longer open the app, email <a href="mailto:contact@lenouai.com?subject=Delete%20my%20LeNouAI%20account" className="text-link">contact@lenouai.com</a> from your sign-in email address with the subject "Delete my LeNouAI account", and we will delete your account and data the same way. Deleting your account does not cancel a subscription: manage an Apple subscription in your iPhone Settings → Apple Account → Subscriptions, and a Google Play subscription in the Google Play app → Profile → Payments &amp; subscriptions → Subscriptions. For full details, see section 10 of our <Link href="/privacy" className="text-link">Privacy Policy</Link>.</p>
              <p><a href={`${APPS.lenouai}/guide`} className="text-link" data-testid="link-support-guide">How to use LeNouAI (Guide)</a></p>
            </article>

            <article id="lenoupos" className="help-card" aria-labelledby="h-lenoupos" data-testid="help-lenoupos">
              <div className="help-head"><img src="/apps/lenoupos.png" alt="" width={48} height={48} /><h3 id="h-lenoupos">LeNouPOS</h3></div>
              <p>For salon owners and staff: setup, the front desk, the break-room iPad, Clover, printers and payroll. Tell us your salon's name when you call or text.</p>
              <h4>Your plan and bills</h4>
              <p>Change your card, see bills or cancel in Your Account on pos.lenouai.com.</p>
              <p><a href={APPS.lenoupos} className="text-link" data-testid="link-support-pos">Go to pos.lenouai.com</a></p>
            </article>

            <article id="mylenou" className="help-card" aria-labelledby="h-mylenou" data-testid="help-mylenou">
              <div className="help-head"><img src="/apps/mylenou.png" alt="" width={48} height={48} /><h3 id="h-mylenou">MyLeNou</h3></div>
              <p>For a booking, a visit, points, balance or a membership, please contact your salon. Something not working in the app? Contact us.</p>
              <h4>Account deletion</h4>
              <p>In the app: Profile → Delete Account. Your visits, points and balance stay with each salon; ask the salon if you want them removed.</p>
              <p><a href={APPS.mylenou} className="text-link" data-testid="link-support-mylenou">my.lenouai.com</a> · <a href={APPS.mylenouAppStore} className="text-link" data-testid="link-support-mylenou-store">MyLeNou on the App Store</a> · <a href={STORES.mylenou.googlePlay} className="text-link" data-testid="link-support-mylenou-play">on Google Play</a></p>
            </article>
          </div>
        </section>

        <section aria-labelledby="s-bug">
          <h2 id="s-bug">Reporting a technical problem</h2>
          <ol className="steps">
            <li>Note which app you were using and what you were doing when the problem happened.</li>
            <li>Record your device, operating system version, and app version.</li>
            <li>Take a screenshot if it helps, making sure it shows no sensitive personal or financial information.</li>
            <li>Send the details to the support email above, or text us a short description.</li>
          </ol>
        </section>
      </div>
    </Shell>
  );
}
