import { RenderMode, ServerRoute } from '@angular/ssr';
import { EVENTS } from './core/data/events';
import { MINISTRIES } from './core/data/ministries';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'eventos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => EVENTS.map((e) => ({ slug: e.slug })),
  },
  {
    path: 'ministerios/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => MINISTRIES.map((m) => ({ slug: m.slug })),
  },
  // Qualquer outro endereço: página 404 com o código HTTP correcto
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
