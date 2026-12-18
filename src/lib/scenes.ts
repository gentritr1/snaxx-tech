import { reducedMotion } from './motion';

// Scroll scenes for "Still Life". Each [data-scene] is a tall section with a sticky stage inside;
// its progress p (0 → 1 while the stage is pinned) becomes CSS custom properties through the CSSOM
// (the CSP forbids style attributes, not setProperty). Without JavaScript, or with reduced motion,
// the CSS shows every scene in its final state: photo open, name in place.

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 3);

function progress(el: HTMLElement, vh: number) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - vh));
}

/** The table: push into the stand (the zoom origin stays put), the café opens from it, the name slides in. */
function table(el: HTMLElement, vh: number) {
  const p = progress(el, vh);
  const photo = el.querySelector<HTMLElement>('.table__photo');
  if (!photo) return;
  const s = 1 + 5.5 * inOut(seg(p, 0.06, 0.72));
  const r = photo.getBoundingClientRect();
  // the stand's spot on screen (matches --ox / --oy in index.css)
  const cx = r.left + 0.77 * r.width;
  const cy = r.top + 0.42 * r.height;
  const set = (k: string, v: string) => el.style.setProperty(k, v);
  set('--s', s.toFixed(4));
  set('--hy', `${(-48 * out(seg(p, 0, 0.22))).toFixed(1)}px`);
  set('--ho', (1 - seg(p, 0.02, 0.18)).toFixed(3));
  set('--to', (1 - seg(p, 0, 0.07)).toFixed(3));
  set('--cx', `${cx.toFixed(1)}px`);
  set('--cy', `${cy.toFixed(1)}px`);
  const open = inOut(seg(p, 0.42, 0.8));
  set('--r', `${(150 * open).toFixed(2)}vmax`);
  // shut, the café is out of the page entirely (it is decorative: aria-hidden, nothing to focus)
  el.querySelector('.world--kiwii')?.classList.toggle('is-shut', open === 0);
  set('--ko', seg(p, 0.72, 0.82).toFixed(3));
  set('--nx', `${(70 - 72 * out(seg(p, 0.66, 1))).toFixed(2)}vw`);
}

/** A chapter opener: the photo opens as a circle from its object, then the name slides across. */
function chapter(el: HTMLElement, vh: number) {
  // measured from the moment the opener enters the screen, so the photo is already opening as it
  // slides in (no empty screen of colour first): 0 = top at the bottom edge, 0.5 = pinned, 1 = released
  const r = el.getBoundingClientRect();
  const q = clamp((vh - r.top) / Math.max(1, r.height));
  el.style.setProperty('--r', `${(150 * inOut(seg(q, 0.1, 0.56))).toFixed(2)}vmax`);
  el.style.setProperty('--nx', `${(70 - 72 * out(seg(q, 0.42, 0.86))).toFixed(2)}vw`);
  el.style.setProperty('--ko', seg(q, 0.5, 0.6).toFixed(3));
}

/** Starts the scenes; returns a cleanup. Adds .motion to <html> so the CSS uses the start states. */
export function startScenes(nav: HTMLElement | null): () => void {
  const root = document.documentElement;
  const hero = document.querySelector<HTMLElement>('[data-scene="table"]');
  const chapters = [...document.querySelectorAll<HTMLElement>('[data-scene="chapter"]')];
  let raf = 0;

  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    // past the table, the bar gets its own ground so it reads over every chapter colour
    if (nav && hero) nav.classList.toggle('nav--solid', hero.getBoundingClientRect().bottom < vh * 0.25);
    if (reducedMotion()) {
      root.classList.remove('motion');
      return;
    }
    root.classList.add('motion');
    if (hero) table(hero, vh);
    chapters.forEach((c) => chapter(c, vh));
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  mq.addEventListener('change', onScroll);
  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    mq.removeEventListener('change', onScroll);
    cancelAnimationFrame(raf);
    root.classList.remove('motion');
  };
}
