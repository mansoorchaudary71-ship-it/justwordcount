import type { RouteId } from '../data/pages';
import { hrefFor } from './Header';

export default function Footer({ current }: { current: RouteId }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-600">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={hrefFor('home', current)}
            className="font-medium text-slate-800 hover:text-indigo-600"
          >
            Word Counter
          </a>
          <a
            href={hrefFor('character-counter', current)}
            className="font-medium text-slate-800 hover:text-indigo-600"
          >
            Character Counter
          </a>
          <a
            href={hrefFor('case-converter', current)}
            className="font-medium text-slate-800 hover:text-indigo-600"
          >
            Case Converter
          </a>
        </div>
        <p className="mt-4 leading-relaxed">
          Free tools, no sign-up. All counting happens in your browser — your
          text is never uploaded, stored or shared.
        </p>
        <p className="mt-2 text-slate-400">
          WordCounter — count words and characters online, free.
        </p>
      </div>
    </footer>
  );
}
