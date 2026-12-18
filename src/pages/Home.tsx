import { useEffect } from 'react';
import { Shell } from '@/components/Shell';
import { usePageMeta } from '@/lib/meta';
import { startScenes } from '@/lib/scenes';
import { HOME_META } from '@/seo';
import { Hero } from '@/sections/Hero';
import { Work } from '@/sections/Work';
import { Contact, Studio } from '@/sections/Studio';

export default function Home() {
  usePageMeta(HOME_META);
  useEffect(() => startScenes(document.querySelector<HTMLElement>('.nav')), []);
  return (
    <Shell className="home">
      <Hero />
      <Work />
      <Studio />
      <Contact />
    </Shell>
  );
}
