import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Transição "líquida" entre secções.
 * `from` = cor da secção de cima (que escorre), `to` = cor da secção de baixo.
 * Com `rise`, é a cor de baixo que sobe (onda inversa).
 */
@Component({
  selector: 'app-drip',
  template: `
    <svg viewBox="0 0 1440 124" preserveAspectRatio="none" aria-hidden="true" focusable="false"
      [style.background]="rise() ? from() : to()" [class.rise]="rise()">
      <path [style.fill]="rise() ? to() : from()" d="M0 0H1440V52C1405 52 1398 96 1372 96C1346 96 1350 58 1316 54C1240 46 1196 70 1130 66C1086 63 1084 44 1050 44C1018 44 1014 108 986 110C958 112 962 60 930 56C860 48 820 72 760 70C700 68 690 50 650 50C612 50 606 84 580 84C554 84 556 56 520 54C440 50 400 76 330 74C290 73 282 52 250 52C214 52 212 118 184 120C156 122 158 66 124 60C80 52 40 70 0 66Z" />
    </svg>
  `,
  styles: `
    :host { display: block; line-height: 0; margin-block: -1px; position: relative; z-index: 1; }
    svg { display: block; width: 100%; height: clamp(36px, 7vw, 108px); }
    .rise { transform: scale(-1, -1); }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Drip {
  readonly from = input('var(--cream)');
  readonly to = input('var(--navy)');
  readonly rise = input(false);
}
