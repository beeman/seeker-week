// @ts-check
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  base: '/seeker-week',
  integrations: [
    starlight({
      sidebar: [
        {
          items: [
            { label: 'Start Here', slug: 'index' },
            { label: 'Schedule', slug: 'schedule' },
            { label: 'Setup', slug: 'setup' },
            { label: 'Build Tracks', slug: 'build-tracks' },
            { label: 'Publishing', slug: 'publishing' },
            { label: 'Seeker Context', slug: 'seeker-context' },
            { label: 'Resources', slug: 'resources' },
          ],
          label: 'Workshop',
        },
      ],
      social: [
        {
          href: 'https://github.com/beeman/seeker-week',
          icon: 'github',
          label: 'GitHub',
        },
      ],
      title: 'Seeker Week',
    }),
  ],
  site: 'https://beeman.github.io',
});
