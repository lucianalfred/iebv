import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ResponsiveImage as ImageData } from '../../../core/models/content.models';

/**
 * <img> com srcset WebP, dimensões intrínsecas (sem layout shift) e lazy loading por defeito.
 * Use `priority` apenas para a imagem principal visível no carregamento.
 */
@Component({
  selector: 'app-responsive-image',
  template: `
    <img
      [src]="src()"
      [attr.srcset]="srcset()"
      [attr.sizes]="sizes()"
      [width]="image().width"
      [height]="image().height"
      [alt]="decorative() ? '' : image().alt"
      [attr.loading]="priority() ? 'eager' : 'lazy'"
      [attr.fetchpriority]="priority() ? 'high' : null"
      decoding="async"
    />
  `,
  styles: `
    :host { display: block; }
    img { display: block; width: 100%; height: 100%; object-fit: var(--img-fit, cover); object-position: var(--img-position, center); }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResponsiveImage {
  readonly image = input.required<ImageData>();
  readonly sizes = input('100vw');
  readonly priority = input(false);
  readonly decorative = input(false);

  private readonly url = (w: number) => `/images/${this.image().base}-${w}.webp`;
  protected readonly src = computed(() => {
    const w = this.image().widths;
    return this.url(w[Math.min(1, w.length - 1)]);
  });
  protected readonly srcset = computed(() => this.image().widths.map((w) => `${this.url(w)} ${w}w`).join(', '));
}
