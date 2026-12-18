import { Shell } from '@/components/Shell';
import { copy } from '@/content/copy';
import { usePageMeta } from '@/lib/meta';
import { NOT_FOUND_META } from '@/seo';

export default function NotFound() {
  usePageMeta(NOT_FOUND_META);
  return (
    <Shell className="lost">
      <section className="lost__stage" aria-labelledby="lost-title">
        <p className="label">{copy.notFound.code}</p>
        <h1 id="lost-title" className="d lost__title">
          {copy.notFound.heading}
        </h1>
        <p className="lost__body">{copy.notFound.body}</p>
        <div className="lost__actions">
          <a className="btn" href="/">
            {copy.notFound.home}
          </a>
          <a className="link" href="/legal">
            {copy.notFound.legal}
          </a>
        </div>
      </section>
    </Shell>
  );
}
