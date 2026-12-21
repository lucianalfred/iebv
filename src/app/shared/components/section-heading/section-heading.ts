import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Cabeçalho de secção: etiqueta mono, título condensado (h2), linha a pincel e introdução opcionais. */
@Component({
  selector: 'app-section-heading',
  template: `
    <p class="eyebrow">{{ eyebrow() }}</p>
    @if (script()) {
      <p class="script" aria-hidden="true">{{ script() }}</p>
    }
    <h2 [id]="headingId()">{{ title() }}</h2>
    @if (intro()) {
      <p class="intro">{{ intro() }}</p>
    }
  `,
  host: { '[class.centered]': 'centered()' },
  styles: `
    :host { display: block; max-width: 48rem; margin-bottom: clamp(2.25rem, 4vw, 3.25rem); }
    :host(.centered) { margin-inline: auto; text-align: center; }
    .script { margin: 0 0 -.2em; position: relative; z-index: 1; }
    h2 { margin: 0; }
    .intro { margin: 1.25rem 0 0; color: var(--text-muted); font-size: 1.05rem; max-width: 36rem; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly script = input<string>();
  readonly intro = input<string>();
  /** id do h2, usado em aria-labelledby da secção. */
  readonly headingId = input<string>();
  readonly centered = input(false);
}
