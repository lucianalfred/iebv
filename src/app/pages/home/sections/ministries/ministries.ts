import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MINISTRIES } from '../../../../core/data/ministries';
import { Icon } from '../../../../shared/components/icon/icon';
import { PendingBadge } from '../../../../shared/components/pending-badge/pending-badge';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-ministries',
  imports: [RouterLink, Icon, PendingBadge, SectionHeading, Reveal],
  template: `
    <section id="ministerios" class="section" aria-labelledby="ministerios-title">
      <div class="container">
        <app-section-heading eyebrow="Ministérios e departamentos" title="Servir juntos, cada um com o seu dom"
          headingId="ministerios-title"
          intro="Conheça as áreas de serviço da igreja e encontre o seu lugar na comunidade." />
        <div class="card-grid card-grid--3">
          @for (m of ministries; track m.slug) {
            <article class="card card--interactive" appReveal>
              <div class="top">
                <span class="icon-badge"><app-icon [name]="m.icon" /></span>
                @if (m.pending) {
                  <app-pending-badge />
                }
              </div>
              <h3>
                <a [routerLink]="['/ministerios', m.slug]" class="link-stretched">{{ m.name }}</a>
              </h3>
              <p class="summary">{{ m.summary }}</p>
              <span class="link-arrow" aria-hidden="true">Saber mais <app-icon name="arrow-right" [size]="18" /></span>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
    h3 a { color: var(--navy); text-decoration: none; }
    h3 a:hover { text-decoration: underline; }
    .summary { color: var(--text-muted); font-size: .95rem; margin: 0; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ministries {
  protected readonly ministries = MINISTRIES;
}
