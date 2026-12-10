import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import WordFrequencyTool from '../components/WordFrequencyTool';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function ToolWordFrequencyPage() {
  const meta = PAGES['tool-word-frequency'];
  return (
    <>
      <div className="hero-panel px-5 py-7 sm:px-8 sm:py-9">
        <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
          {meta.h1}
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
          {meta.intro}
        </p>
      </div>

      <div className="mt-6">
        <WordFrequencyTool />
      </div>

      <Reveal className="mt-12">
        <section aria-labelledby="how-to-use">
          <h2
            id="how-to-use"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            How to use the word frequency counter
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <ol className="list-decimal space-y-2 pl-5">
              {HOWTO_STEPS['tool-word-frequency']!.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}:</strong> {step.text}
                </li>
              ))}
            </ol>
            <p>
              The list updates as you type. Nothing you paste is
              uploaded or stored — the counting happens in your browser.
            </p>
          </div>
        </section>
      </Reveal>

      <GuideSection id="how-counted-heading" heading="How word frequency is counted">
        <p>
          Every word is counted, then the words are ranked most common
          first. Words are lowercased before counting and punctuation is
          stripped, so “Word”, “word” and “WORD” are the same word, and
          so are “fox.” and “fox”. Numbers count as words. The share is
          its count divided by the total word count — so a word that
          appears 5 times in 100 words has a share of 5%.
        </p>
        <p>
          The list shows 25 words by default; switch to 10, 50 or all
          words above the box. The total and unique word counts stay the
          same whatever you show. If two words tie, they are listed
          alphabetically, so the order is stable.
        </p>
      </GuideSection>

      <GuideSection id="what-shows-heading" heading="What the frequency list shows you">
        <p>
          The most common words in the piece are its vocabulary. In an
          essay they are usually the key terms — the words the argument
          turns on. In a story they are the names and the repeated actions.
          If the word at the top surprises you, the piece may not be
          about what you thought it was about.
        </p>
        <p>
          The list is also the fastest way to find repetition. A word
          that appears far more often than its neighbours is usually
          doing work it does not need to do — the same adjective in
          every sentence, the same filler word. Reading those sentences
          will tell you whether it earns its place. For the shape of
          those sentences, the{' '}
          <a
            href={hrefFor('tool-sentence-counter', 'tool-word-frequency')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            sentence counter
          </a>{' '}
          breaks the text down sentence by sentence.
        </p>
      </GuideSection>

      <GuideSection id="stopwords-heading" heading="Stopwords: counted or not?">
        <p>
          Common words like “the”, “and” and “of” appear in every text,
          so they are left out by default — they would top every list.
          Tick “Include common words” and they are counted like any
          other word, ranked by their real counts.
        </p>
        <p>
          There are two good reasons to turn them on. The first is
          checking for filler: words like “just”, “very” and “really”
          are not stopwords here, but they behave like them, and the
          full list shows how often you lean on them. The second is
          curiosity — the most common word in almost any English text
          is “the”, and seeing it at the top is normal, not a problem.
          What matters is the words below it.
        </p>
      </GuideSection>

      <GuideSection id="edit-heading" heading="How to use word frequency to edit">
        <p>
          Start at the top of the list and work down. For each word in
          the top ten, ask whether it earns its count. A key term
          repeated through an essay is normal; the same ordinary word
          in every sentence is not. If one word tops the list by a wide
          margin, read the sentences that contain it — a synonym or a
          cut usually fixes it.
        </p>
        <p>
          Then check the long tail. A text with very few unique words
          for its length is probably repeating itself, while a text
          with a huge number of words used once is probably wandering.
          Neither is a verdict on its own — a technical piece needs
          its terms repeated, and a story needs variety — but the
          unique-word count next to the total tells you which of the
          two you are looking at. When the vocabulary looks right,
          check the length against the target in the{' '}
          <a
            href={hrefFor('guide-essay-word-count', 'tool-word-frequency')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            essay word-count guide
          </a>
          .
        </p>
      </GuideSection>

      <GuideSection id="frequency-vs-density-heading" heading="Word frequency vs keyword density">
        <p>
          They answer different questions. Frequency ranks every word
          by how often it appears, with counts first — it finds
          repetition. Keyword density shows only the top 10 content
          words and each word’s share of all words, to say what the
          text is about.
        </p>
        <p>
          The two agree most of the time: the most frequent content
          word is usually the densest too. Where they differ is the
          long tail — density stops at ten words, while frequency
          keeps going to the last word used once. For editing, use
          frequency; for checking what a page is really about, use
          density.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['tool-word-frequency']}
        heading="Frequently asked questions about the word frequency counter"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Want the full picture? The{' '}
        <a
          href={hrefFor('home', 'tool-word-frequency')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          word counter
        </a>{' '}
        shows keyword density for the same text.
      </p>

      <RelatedLinks current="tool-word-frequency" />
    </>
  );
}
