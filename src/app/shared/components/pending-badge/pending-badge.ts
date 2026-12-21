import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Marca visível para conteúdos que aguardam informação oficial da igreja. */
@Component({
  selector: 'app-pending-badge',
  template: `{{ label() }}`,
  host: { role: 'note' },
  styles: `
    :host {
      display: inline-flex; align-items: center; gap: .35rem;
      padding: .2rem .6rem; border-radius: 999px;
      font-size: .75rem; font-weight: 600; letter-spacing: .01em;
      color: var(--pending-text); background: var(--pending-bg); border: 1px dashed var(--pending-border);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingBadge {
  readonly label = input('A confirmar');
}
