import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { shortDate } from '../../../core/data/events';
import { ChurchEvent } from '../../../core/models/content.models';
import { Icon } from '../icon/icon';
import { ResponsiveImage } from '../responsive-image/responsive-image';

/** Cartão de notícia/evento: imagem, data, título, local e resumo. Todo o cartão é clicável. */
@Component({
  selector: 'app-event-card',
  imports: [RouterLink, Icon, ResponsiveImage],
  template: `
    <article class="card card--interactive">
      <div class="thumb">
        <app-responsive-image [image]="event().image" [decorative]="true"
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
        <time class="date" [attr.datetime]="event().startDate">
          <span class="day">{{ date().day }}</span>
          <span class="month">{{ date().month }}</span>
        </time>
      </div>
      <div class="body">
        <p class="category">{{ event().category }}</p>
        <h3>
          <a [routerLink]="['/eventos', event().slug]" class="link-stretched">{{ event().title }}</a>
        </h3>
        <ul class="meta" role="list">
          <li><app-icon name="calendar" [size]="16" /> <span>{{ when() }}</span></li>
          <li><app-icon name="map-pin" [size]="16" /> {{ event().place }}</li>
        </ul>
        <p class="summary">{{ event().summary }}</p>
        <span class="link-arrow" aria-hidden="true">Ler mais <app-icon name="arrow-right" [size]="18" /></span>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .card { height: 100%; padding: 0; overflow: hidden; background: var(--cream); }
    .thumb { position: relative; aspect-ratio: 4 / 4.3; overflow: hidden; border-bottom: var(--border); --img-position: top; }
    .thumb app-responsive-image { height: 100%; transition: transform .6s var(--ease); }
    .card:hover .thumb app-responsive-image { transform: scale(1.04); }
    .date {
      position: absolute; top: 0; left: 0; display: grid; place-items: center; min-width: 4.25rem; padding: .7rem .6rem;
      background: var(--navy); color: var(--white); line-height: 1;
    }
    .day { font: 400 2rem var(--font-display); }
    .month { margin-top: .3rem; font: 500 .7rem var(--font-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--text-on-navy-muted); }
    .body { display: flex; flex-direction: column; flex: 1; padding: 1.5rem; }
    .category { margin: 0 0 .6rem; font: 500 .72rem var(--font-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--text-muted); }
    h3 { margin: 0 0 .75rem; }
    h3 a { font: 400 1.75rem/1 var(--font-display); text-transform: uppercase; color: var(--navy); text-decoration: none; }
    .meta { display: grid; gap: .3rem; margin: 0 0 1rem; font: 400 .78rem/1.5 var(--font-mono); text-transform: uppercase; color: var(--ink); }
    .meta li { display: flex; gap: .5rem; align-items: flex-start; }
    .meta app-icon { margin-top: .15rem; color: var(--navy); }
    .summary { font-size: .95rem; margin: 0; color: var(--text-muted); }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCard {
  readonly event = input.required<ChurchEvent>();
  protected readonly date = computed(() => shortDate(this.event().startDate));
  protected readonly when = computed(() => {
    const e = this.event();
    return e.time ? `${e.dateLabel}, ${e.time}` : e.dateLabel;
  });
}
