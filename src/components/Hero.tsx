/**
 * Hero — the page hero, RONIN-banner style: navy headline on a warm
 * beige panel, intro copy, and a typographic emblem on the right (the
 * product-photo position). On mobile the emblem stacks below the text,
 * smaller and centred. H1 and intro are passed through unchanged.
 */
import HeroEmblem, { type EmblemVariant } from './HeroEmblem';

export default function Hero({
  h1,
  intro,
  emblem,
}: {
  h1: string;
  intro: string;
  emblem: EmblemVariant;
}) {
  return (
    <div className="hero-panel px-5 py-7 sm:px-8 sm:py-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-8">
        <div className="min-w-0 flex-1">
          <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
            {h1}
          </h1>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
            {intro}
          </p>
        </div>
        <HeroEmblem variant={emblem} />
      </div>
    </div>
  );
}
