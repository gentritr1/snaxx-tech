import { STUDIO_EMAIL, principles, studio } from '@/config';
import { copy } from '@/content/copy';
import { Picture } from '@/components/Picture';

/** The studio: the hands-at-work photo beside the promises, on the photo's cobalt. */
export function Studio() {
  return (
    <section id="studio" className="studio" aria-labelledby="studio-title">
      <div className="studio__photo">
        <Picture name="photo-studio" alt={copy.studio.photoAlt} sizes="(max-width: 900px) 100vw, 50vw" />
      </div>
      <div className="studio__text">
        <p className="label">{copy.studio.label}</p>
        <h2 id="studio-title" className="d studio__title">
          {copy.studio.heading}
        </h2>
        <p className="studio__about">{studio.about}</p>
        <ol className="studio__list">
          {principles.map((p, i) => (
            <li key={p.title}>
              <span className="studio__num" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The closing shot: back on the table's magenta, one line and the address. */
export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <p className="label">{copy.contact.label}</p>
      <h2 id="contact-title" className="d contact__title">
        {copy.contact.heading.map((l) => (
          <span key={l}>{l} </span>
        ))}
      </h2>
      <div className="contact__row">
        <a className="btn" href={`mailto:${STUDIO_EMAIL}`}>
          {copy.contact.button}
        </a>
        <a className="contact__email" href={`mailto:${STUDIO_EMAIL}`}>
          {STUDIO_EMAIL}
        </a>
      </div>
      <dl className="facts contact__facts">
        {copy.contact.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
        <div>
          <dt>{copy.contact.support}</dt>
          <dd>
            <a className="link" href="/legal">
              {copy.footer.legalAll}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
