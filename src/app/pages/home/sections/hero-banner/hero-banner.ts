import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IMAGES } from '../../../../core/data/images';
import { ResponsiveImage } from '../../../../shared/components/responsive-image/responsive-image';

/**
 * Faixa de imagem a toda a largura (bloco 2 do wireframe).
 * O banner oficial tem 720 px: é mostrado nítido ao centro, sobre uma versão
 * desfocada da mesma imagem que preenche a largura, para não o ampliar em excesso.
 */
@Component({
  selector: 'app-hero-banner',
  imports: [ResponsiveImage],
  template: `
    <div class="band">
      <app-responsive-image class="backdrop" [image]="banner" [decorative]="true" [priority]="true" />
      <figure class="container">
        <app-responsive-image class="banner" [image]="banner" [priority]="true"
          sizes="(min-width: 1024px) 960px, 100vw" />
        <figcaption class="visually-hidden">{{ banner.alt }}</figcaption>
      </figure>
    </div>
  `,
  styles: `
    .band { position: relative; overflow: hidden; background: var(--navy-deep); }
    .backdrop { position: absolute; inset: -40px; filter: blur(28px) brightness(.55) saturate(.8); transform: scale(1.1); }
    figure { position: relative; margin: 0 auto; padding-block: clamp(0rem, 3vw, 2.5rem); }
    .banner {
      aspect-ratio: 720 / 277; max-width: 960px; margin-inline: auto;
      border-radius: clamp(0px, 1.5vw, var(--radius-lg)); overflow: hidden;
      box-shadow: 0 30px 60px -20px rgb(0 0 0 / .6);
    }
    @media (max-width: 639px) {
      figure { padding-inline: 0; }
      .backdrop { display: none; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroBanner {
  protected readonly banner = IMAGES.banner;
}
