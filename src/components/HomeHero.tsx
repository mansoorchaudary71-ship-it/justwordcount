/**
 * HomeHero — 4C-D "Goal Podium Tower" (chosen 2026-12-15): deep blue +
 * amber, copy left, centred stacked measure blocks right crowned by a
 * progress ring. Benefit H1/sub from the mockup; the page's original
 * SEO intro is kept sr-only, and the real editor follows immediately
 * below (Start counting scrolls to it and focuses it). Tower values
 * are labelled sample counts. Pure CSS scene, fixed heights — no CLS.
 */
export default function HomeHero({ intro }: { intro: string }) {
  const startCounting = () => {
    const el = document.getElementById('counter-input');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => el.focus({ preventScroll: true }), 450);
    }
  };
  const block = (
    cls: string,
    label: string,
    value: string,
    w1: number,
    w2: number,
  ) => (
    <div className={`hero4-block ${cls}`}>
      <small>{label}</small>
      <b>{value}</b>
      <div className="hero4-line" style={{ width: `${w1}%` }} />
      <div className="hero4-line" style={{ width: `${w2}%` }} />
    </div>
  );
  return (
    <section className="hero4" aria-labelledby="home-hero-heading">
      <div className="hero4-copy">
        <p className="hero4-eyebrow">Hit every word limit</p>
        <h1 id="home-hero-heading" className="hero4-h1">
          One tower.
          <br />
          Every measure.
        </h1>
        <p className="hero4-sub">
          Words, characters, sentences and reading time stacked toward your
          goal — the ring shows your progress at a glance.
        </p>
        <p className="sr-only">{intro}</p>
        <div className="hero4-cta">
          <button type="button" className="hero4-btn" onClick={startCounting}>
            Start counting
          </button>
          <a className="hero4-ghost" href="#site-tools">
            See all tools
          </a>
        </div>
        <p className="hero4-note">Sample counts shown for illustration.</p>
      </div>

      <div className="hero4-tower" aria-hidden="true">
        <div className="hero4-ring">
          <span>
            <b>26%</b>
            <small>OF 500</small>
          </span>
        </div>
        {block('hero4-t4', 'Reading', '1 min', 72, 48)}
        {block('hero4-t3', 'Sentences', '9', 80, 54)}
        {block('hero4-t2', 'Characters', '742', 84, 58)}
        {block('hero4-t1', 'Words', '128', 88, 64)}
      </div>

      <div className="hero4-trust">
        <span>
          <b>20</b> free pages
        </span>
        <span>
          <b>0</b> sign-up
        </span>
        <span>
          <b>100%</b> in your browser
        </span>
      </div>
    </section>
  );
}
