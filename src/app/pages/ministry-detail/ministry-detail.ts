import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHURCH, telHref } from '../../core/data/church';
import { EVENTS } from '../../core/data/events';
import { findMinistry, MINISTRIES } from '../../core/data/ministries';
import { SeoService } from '../../core/services/seo.service';
import { EventCard } from '../../shared/components/event-card/event-card';
import { Icon } from '../../shared/components/icon/icon';
import { PendingBadge } from '../../shared/components/pending-badge/pending-badge';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-ministry-detail',
  imports: [RouterLink, EventCard, Icon, PendingBadge, NotFound],
  templateUrl: './ministry-detail.html',
  styleUrl: './ministry-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MinistryDetail {
  readonly slug = input.required<string>();
  protected readonly ministry = computed(() => findMinistry(this.slug()));
  protected readonly related = computed(() =>
    EVENTS.filter((e) => this.ministry()?.relatedEvents?.includes(e.slug)),
  );
  protected readonly others = computed(() => MINISTRIES.filter((m) => m.slug !== this.slug()));
  protected readonly phone = CHURCH.phones[0];
  protected readonly tel = telHref;

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const m = this.ministry();
      if (!m) return;
      seo.set({ title: `${m.name} — Ministérios`, description: m.summary, path: `/ministerios/${m.slug}` });
    });
  }
}
