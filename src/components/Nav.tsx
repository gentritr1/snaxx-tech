import { useEffect, useRef } from 'react';
import { copy } from '@/content/copy';
import { Wordmark } from './Logo';

export function Nav() {
  const menu = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = menu.current;
    if (!d) return;
    // The dialog closes on Esc by itself; focus goes back to the button that opened it.
    const onClose = () => opener.current?.focus();
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, []);

  const close = () => menu.current?.close();
  const all = [...copy.nav.links, copy.nav.contact];

  return (
    <header className="nav">
      <a className="skip" href="#main">
        {copy.skip}
      </a>
      <div className="nav__bar">
        <a href="/" className="nav__logo" aria-label="Snaxx Tech, home">
          <Wordmark />
        </a>
        <nav className="nav__links" aria-label="Main">
          <ul>
            {copy.nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="pill nav__contact" href={copy.nav.contact.href}>
          {copy.nav.contact.label}
        </a>
        <button
          ref={opener}
          type="button"
          className="pill nav__menu"
          aria-controls="menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          {copy.nav.menu}
        </button>
      </div>

      <dialog id="menu" ref={menu} className="menu" aria-label={copy.nav.menu}>
        <div className="menu__top">
          <Wordmark />
          <button type="button" className="pill" onClick={close}>
            {copy.nav.close}
          </button>
        </div>
        <nav aria-label="Menu links">
          <ul className="menu__links">
            {all.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>
                  <span className="menu__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
