import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CHURCH } from '../../core/data/church';
import { SeoService } from '../../core/services/seo.service';
import { Drip } from '../../shared/components/drip/drip';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Faith } from './sections/faith/faith';
import { Gallery } from './sections/gallery/gallery';
import { Hero } from './sections/hero/hero';
import { Ministries } from './sections/ministries/ministries';
import { News } from './sections/news/news';
import { Schedule } from './sections/schedule/schedule';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Faith, Schedule, Ministries, News, Gallery, Contact, Drip],
  template: `
    <app-hero />
    <app-about />
    <app-faith />
    <app-drip from="var(--cream)" to="var(--navy)" />
    <app-schedule />
    <app-drip from="var(--navy)" to="var(--cream)" />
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
