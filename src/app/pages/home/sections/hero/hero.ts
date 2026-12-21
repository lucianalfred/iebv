import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHURCH } from '../../../../core/data/church';
import { IMAGES } from '../../../../core/data/images';
import { Drip } from '../../../../shared/components/drip/drip';
import { Icon } from '../../../../shared/components/icon/icon';
import { ResponsiveImage } from '../../../../shared/components/responsive-image/responsive-image';

/**
 * Abertura: título condensado gigante + linha a pincel sobreposta,
 * seguido da faixa de imagem a toda a largura (bloco 2 do wireframe) com bordas líquidas.
 */
@Component({
  selector: 'app-hero',
  imports: [RouterLink, Drip, Icon, ResponsiveImage],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly church = CHURCH;
  protected readonly banner = IMAGES.banner;
}
