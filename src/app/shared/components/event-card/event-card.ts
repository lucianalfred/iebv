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
    .card { height: 100%; padding: 0; overflow: hidden; }
    .thumb { position: relative; aspect-ratio: 3 / 4; background: var(--navy-50); --img-position: top; }
    @media (min-width: 640px) { .thumb { aspect-ratio: 4 / 4.4; } }
    .date {
      position: absolute; top: 1rem; left: 1rem; display: grid; place-items: center;
      min-width: 3.5rem; padding: .5rem .6rem; border-radius: .75rem;
      background: var(--white); box-shadow: var(--shadow); line-height: 1; font-family: var(--font-heading);
    }
    .day { font-size: 1.4rem; font-weight: 800; color: var(--navy); }
    .month { margin-top: .2rem; font-size: .7rem; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; color: var(--text-muted); }
    .body { display: flex; flex-direction: column; flex: 1; padding: 1.5rem; }
    .category { margin: 0 0 .5rem; font-size: .75rem; font-weight: 650; letter-spacing: .1em; text-transform: uppercase; color: var(--text-muted); }
    h3 a { color: var(--navy); text-decoration: none; }
    h3 a:hover { text-decoration: underline; }
    .meta { display: grid; gap: .3rem; margin: .25rem 0 .9rem; padding: 0; font-size: .875rem; color: var(--text-muted); }
    .meta li { display: flex; gap: .45rem; align-items: flex-start; }
    .meta app-icon { margin-top: .2rem; color: var(--navy); }
    .summary { font-size: .95rem; margin: 0; }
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
