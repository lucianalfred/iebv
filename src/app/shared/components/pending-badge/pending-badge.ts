import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Marca visível para conteúdos que aguardam informação oficial da igreja. */
@Component({
  selector: 'app-pending-badge',
  template: `{{ label() }}`,
  host: { role: 'note' },
  styles: `
    :host {
      display: inline-flex; align-items: center;
      padding: .25rem .55rem;
      font-family: var(--font-mono); font-size: .68rem; font-weight: 500; letter-spacing: .06em; text-transform: uppercase;
      color: var(--pending-text); background: var(--pending-bg); border: 1px dashed var(--pending-border);
      white-space: nowrap;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingBadge {
  readonly label = input('A confirmar');
}
