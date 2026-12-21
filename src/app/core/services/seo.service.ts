import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CHURCH } from '../data/church';

export interface PageSeo {
  title: string;
  description: string;
  /** Caminho da página, ex.: '/eventos/15-aniversario'. */
  path: string;
  /** Caminho absoluto no site de uma imagem para partilha. */
  image?: string;
  type?: 'website' | 'article';
}

const DEFAULT_IMAGE = '/brand/og-image-1200x630.png';

/** Título, description, Open Graph, Twitter e canonical por página (funciona em SSR). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  set(page: PageSeo): void {
    const fullTitle = page.path === '/' ? page.title : `${page.title} | ${CHURCH.shortName}`;
    const base = CHURCH.siteUrl.replace(/\/$/, '');
    const abs = (p: string) => (base ? base + p : p);
    const image = abs(page.image ?? DEFAULT_IMAGE);

    this.title.setTitle(fullTitle);
    const tags: [string, string, 'name' | 'property'][] = [
      ['description', page.description, 'name'],
      ['og:title', fullTitle, 'property'],
      ['og:description', page.description, 'property'],
      ['og:type', page.type ?? 'website', 'property'],
      ['og:image', image, 'property'],
      ['og:site_name', CHURCH.name, 'property'],
      ['og:locale', 'pt_AO', 'property'],
      ['twitter:card', 'summary_large_image', 'name'],
      ['twitter:title', fullTitle, 'name'],
      ['twitter:description', page.description, 'name'],
      ['twitter:image', image, 'name'],
    ];
    for (const [key, content, attr] of tags) {
      this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
    }

    // canonical e og:url só fazem sentido com o domínio público configurado
    this.doc.head.querySelector('link[rel="canonical"]')?.remove();
    if (base) {
      this.meta.updateTag({ property: 'og:url', content: abs(page.path) }, 'property="og:url"');
      const link = this.doc.createElement('link');
      link.rel = 'canonical';
      link.href = abs(page.path);
      this.doc.head.appendChild(link);
    }
  }
}
