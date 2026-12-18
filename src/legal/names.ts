// The apps with legal documents, without their texts, so the footer on every
// page can link to them without loading src/legal/content.ts. The prerender
// step fails the build if this list drifts from content.ts.
export const legalAppNames = [
  { slug: 'arrows', name: 'Arrows' },
  { slug: 'block-destroy', name: 'Block Destroy' },
  { slug: 'geo-guesser-world-3d', name: 'Geo Guesser World 3D!' },
] as const;

