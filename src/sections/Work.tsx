import { products, type Product } from '@/config';
import { copy } from '@/content/copy';
import { worlds } from '@/content/table';
import { Picture } from '@/components/Picture';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** What the product is: the real screen on its photo's colour, the line, the facts, the way in. */
function Body({ p, i }: { p: Product; i: number }) {
  return (
    <div className="chapter__body">
      <div className={`chapter__shot chapter__shot--${p.id}`}>
        <Picture name={p.image.name} alt={p.image.alt} sizes="(max-width: 760px) 86vw, (max-width: 1200px) 40vw, 560px" />
      </div>
      <div className="chapter__text">
        <p className="chapter__kind">
          <span aria-hidden="true">0{i + 1} · </span>
          {p.kind}
        </p>
        <p className="d chapter__line">{p.line}</p>
        <dl className="facts">
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="chapter__actions">
          {p.href ? (
            <a className="pill pill--lg" href={p.href} {...external}>
              {p.action}
              <span aria-hidden="true"> ↗</span>
              <span className="sr-only"> {copy.work.newTab}</span>
            </a>
          ) : (
            <p className="chapter__status">{p.status}</p>
          )}
          {p.legalSlug && (
            <a className="link link--quiet" href={`/${p.legalSlug}/privacy`}>
              {copy.work.legal}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Six chapters, one per product. Each opens full bleed on its photograph (a circle growing from the
 * product's object, src/lib/scenes.ts) with the name sliding across, then continues on the photo's
 * own backdrop colour. Kiwii Menu's opening happens in the hero, so its chapter starts at the body.
 */
export function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        {copy.work.heading}
      </h2>
      {products.map((p, i) => (
        <article key={p.id} id={`p-${p.id}`} className={`chapter chapter--${p.id}`} aria-labelledby={`p-${p.id}-name`}>
          {i === 0 ? (
            <>
              <h3 id={`p-${p.id}-name`} className="sr-only">
                {p.name}
              </h3>
              {/* without motion the café can't open out of the table: it opens the chapter instead */}
              <div className="chapter__open chapter__open--still" aria-hidden="true">
                <div className="chapter__pin">
                  <div className="world" data-bleed>
                    <Picture name={worlds[p.id].photo} alt="" sizes="100vw" />
                    <p className="world__kicker">
                      <b>01</b>
                      {p.kind}
                    </p>
                    <p className="d world__name">{p.name}</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="chapter__open" data-scene="chapter">
              <div className="chapter__pin">
                <div className="world" data-bleed>
                  <Picture name={worlds[p.id].photo} alt={worlds[p.id].photoAlt} sizes="100vw" />
                  <p className="world__kicker" aria-hidden="true">
                    <b>0{i + 1}</b>
                    {p.kind}
                  </p>
                  <h3 id={`p-${p.id}-name`} className={`d world__name${p.name.length > 12 ? ' world__name--long' : ''}`}>
                    {p.name}
                  </h3>
                </div>
              </div>
            </div>
          )}
          <Body p={p} i={i} />
        </article>
      ))}
    </section>
  );
}
