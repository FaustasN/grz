import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Autovaldika – autoservisas Vaidotuose',
    short_name: 'Autovaldika',
    lang: 'lt',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#0d1b3e',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png' },    ],
  };
}
