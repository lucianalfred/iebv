import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CHURCH } from '../../core/data/church';
import { SeoService } from '../../core/services/seo.service';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Gallery } from './sections/gallery/gallery';
import { HeroBanner } from './sections/hero-banner/hero-banner';
import { Ministries } from './sections/ministries/ministries';
import { News } from './sections/news/news';
import { Schedule } from './sections/schedule/schedule';
import { Welcome } from './sections/welcome/welcome';

@Component({
  selector: 'app-home',
  imports: [HeroBanner, Welcome, About, Schedule, Ministries, News, Gallery, Contact],
  template: `
    <div id="inicio">
      <app-hero-banner />
      <app-welcome />
    </div>
    <app-about />
    <app-schedule />
    <app-ministries />
    <app-news />
    <app-gallery />
    <app-contact />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  constructor() {
    inject(SeoService).set({
      title: `${CHURCH.name} (${CHURCH.shortName}) — Bela Vista, Benfica`,
      description:
        'Igreja Evangélica de Bela Vista (IEBV), na Bela Vista, Benfica: cultos, ministérios, eventos e contactos. Membro da União de Igrejas Evangélicas de Angola.',
      path: '/',
    });
  }
}
