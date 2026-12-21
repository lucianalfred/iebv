import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MINISTRIES } from '../../../../core/data/ministries';
import { Icon } from '../../../../shared/components/icon/icon';
import { PendingBadge } from '../../../../shared/components/pending-badge/pending-badge';
import { Reveal } from '../../../../shared/directives/reveal';

@Component({
  selector: 'app-ministries',
  imports: [RouterLink, Icon, PendingBadge, Reveal],
  template: `
    <section id="ministerios" class="section" aria-labelledby="ministerios-title">
      <div class="container">
        <div class="head">
          <div>
            <p class="eyebrow">Ministérios e departamentos</p>
            <h2 id="ministerios-title">Servir juntos</h2>
          </div>
          <p class="script" aria-hidden="true">cada um com o seu dom</p>
        </div>

        <ul class="list" role="list">
          @for (m of ministries; track m.slug; let i = $index) {
            <li class="item" appReveal>
              <span class="num">{{ i + 1 < 10 ? '0' : '' }}{{ i + 1 }}</span>
              <app-icon class="ico" [name]="m.icon" [size]="28" />
              <div class="main">
                <a [routerLink]="['/ministerios', m.slug]" class="name link-stretched">{{ m.name }}</a>
                <p>{{ m.summary }}</p>
              </div>
              @if (m.pending) {
                <app-pending-badge class="badge" />
              }
              <app-icon class="arrow" name="arrow-right" [size]="28" />
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: .5rem 2rem; margin-bottom: 2.5rem; }
    .head .script { margin: 0 0 .1em; }
    .list { border-top: var(--border); }
    .item {
      position: relative; display: grid; grid-template-columns: 2.25rem 1fr auto; gap: .25rem 1rem; align-items: center;
      padding: 1.4rem .75rem; border-bottom: var(--border); transition: background-color .25s var(--ease), color .25s var(--ease);
    }
    @media (min-width: 768px) { .item { grid-template-columns: 3rem 2.5rem 1fr auto auto; gap: 1.5rem; padding-block: 1.6rem; } }
    .num { font: 500 .8rem var(--font-mono); color: var(--text-muted); }
    .ico { display: none; color: var(--navy); }
    @media (min-width: 768px) { .ico { display: inline-flex; } }
    .name {
      font: 400 clamp(1.9rem, 4.2vw, 3.1rem)/1 var(--font-display); text-transform: uppercase;
      color: var(--navy); text-decoration: none;
    }
    .main p { margin: .4rem 0 0; color: var(--text-muted); font-size: .95rem; max-width: 40rem; }
    .badge { grid-column: 2; justify-self: start; }
    @media (min-width: 768px) { .badge { grid-column: auto; } }
    .arrow { grid-row: 1; grid-column: 3; transition: transform .25s var(--ease); }
    @media (min-width: 768px) { .arrow { grid-column: auto; grid-row: auto; } }
    .item:hover, .item:focus-within { background: var(--navy); color: var(--white); }
    .item:hover .name, .item:focus-within .name, .item:hover .ico, .item:focus-within .ico { color: var(--white); }
    .item:hover p, .item:focus-within p, .item:hover .num, .item:focus-within .num { color: var(--text-on-navy-muted); }
    .item:hover .arrow { transform: translateX(6px); }
    .name:focus-visible { outline-color: var(--white); }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ministries {
  protected readonly ministries = MINISTRIES;
}
