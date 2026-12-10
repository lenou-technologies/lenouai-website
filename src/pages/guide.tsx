import { useEffect } from 'react';
import { Shell, APPS } from '@/components/site';
import { usePageMeta } from '@/lib/site';

// The LeNouAI guide moved to app.lenouai.com/guide (owner 10/12/2026). The built
// guide.html also carries a meta refresh, so the old link works without JavaScript.
const TARGET = `${APPS.lenouai}/guide`;

export default function Guide() {
  usePageMeta('/guide');
  useEffect(() => { window.location.replace(TARGET + window.location.search + window.location.hash); }, []);
  return (
    <Shell>
      <section className="page-hero band"><div className="wrap narrow">
        <p className="eyebrow light">LeNouAI Guide</p>
        <h1 className="display-lg">The guide has moved.</h1>
        <div className="lede"><p>How to use LeNouAI now lives on the LeNouAI website.</p></div>
        <div className="cta-row"><a href={TARGET} className="btn btn-gold" data-testid="link-guide-moved">Open the LeNouAI Guide</a></div>
      </div></section>
    </Shell>
  );
}
