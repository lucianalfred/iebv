import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Cabeçalho de secção: sobretítulo, título (h2) e introdução opcional. */
@Component({
  selector: 'app-section-heading',
  template: `
    <p class="eyebrow">{{ eyebrow() }}</p>
    <h2 [id]="headingId()">{{ title() }}</h2>
    @if (intro()) {
      <p class="intro">{{ intro() }}</p>
    }
  `,
  host: { '[class.centered]': 'centered()' },
  styles: `
    :host { display: block; max-width: 44rem; margin-bottom: clamp(2rem, 4vw, 3rem); }
    :host(.centered) { margin-inline: auto; text-align: center; }
    h2 { margin: 0; }
    .intro { margin: 1rem 0 0; color: var(--text-muted); font-size: 1.0625rem; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly intro = input<string>();
  /** id do h2, usado em aria-labelledby da secção. */
  readonly headingId = input<string>();
  readonly centered = input(false);
}
