import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { telHref } from '../../core/data/church';
import { EVENTS, findEvent } from '../../core/data/events';
import { SeoService } from '../../core/services/seo.service';
import { EventCard } from '../../shared/components/event-card/event-card';
import { Icon } from '../../shared/components/icon/icon';
import { ResponsiveImage } from '../../shared/components/responsive-image/responsive-image';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-event-detail',
  imports: [RouterLink, EventCard, Icon, ResponsiveImage, NotFound],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventDetail {
  /** Vem do parâmetro de rota :slug (withComponentInputBinding). */
  readonly slug = input.required<string>();
  protected readonly event = computed(() => findEvent(this.slug()));
  protected readonly others = computed(() => EVENTS.filter((e) => e.slug !== this.slug()).slice(0, 2));
  protected readonly tel = telHref;

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const e = this.event();
      if (!e) return;
      seo.set({
        title: e.title,
        description: e.summary,
        path: `/eventos/${e.slug}`,
        image: `/images/${e.image.base}-${e.image.widths[e.image.widths.length - 1]}.webp`,
        type: 'article',
      });
    });
  }
}
