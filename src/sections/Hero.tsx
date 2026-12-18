import { products } from '@/config';
import { copy } from '@/content/copy';
import { worlds } from '@/content/table';
import { Picture } from '@/components/Picture';

const kiwii = products[0];

/**
 * The table: one still life holding an object for each product. The objects carry numbered tags to
 * their chapters. The stage is pinned; scrolling pushes into the table stand and Kiwii Menu's café
 * opens out of it (src/lib/scenes.ts). Kiwii Menu's chapter continues in <Work />.
 */
export function Hero() {
  return (
    <section className="table" data-scene="table" aria-labelledby="hero-title">
      <div className="table__pin">
        <div className="table__photo">
          <Picture name="photo-hero" alt={copy.hero.photoAlt} sizes="(max-width: 760px) 93vh, 100vw" priority />
          <ul className="tags" aria-label={copy.hero.tags}>
            {products.map((p, i) => (
              <li key={p.id} className={`tag tag--${p.id}`}>
                <a href={`#p-${p.id}`}>
                  <b aria-hidden="true">0{i + 1}</b>
                  {p.name}
                  <span className="sr-only">, {worlds[p.id].object}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="table__head">
          <h1 id="hero-title" className="d table__title">
            <span>{copy.hero.lines[0]}</span> <span>{copy.hero.lines[1]}</span>
          </h1>
        </div>
        <div className="table__intro">
          <p>{copy.hero.intro}</p>
          <a className="link" href="#work">
            {copy.hero.more} <span aria-hidden="true">↓</span>
          </a>
        </div>
        {/* on phones the objects are too small to tag: the same index as a row (only one of the two lists shows) */}
        <ul className="chips" aria-label={copy.hero.tags}>
          {products.map((p, i) => (
            <li key={p.id}>
              <a href={`#p-${p.id}`}>
                <b aria-hidden="true">0{i + 1}</b>
                {p.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Kiwii Menu's world, opening from the stand */}
        <div className="world world--kiwii" aria-hidden="true" data-bleed>
          <Picture name={worlds.kiwii.photo} alt="" sizes="100vw" />
          <p className="world__kicker">
            <b>01</b>
            {kiwii.kind}
          </p>
          <p className="d world__name">{kiwii.name}</p>
        </div>
      </div>
    </section>
  );
}
