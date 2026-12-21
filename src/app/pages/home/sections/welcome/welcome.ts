import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHURCH } from '../../../../core/data/church';
import { IMAGES } from '../../../../core/data/images';
import { Icon } from '../../../../shared/components/icon/icon';
import { ResponsiveImage } from '../../../../shared/components/responsive-image/responsive-image';

/** Boas-vindas — bloco 3 do wireframe: texto à esquerda, imagem à direita. */
@Component({
  selector: 'app-welcome',
  imports: [RouterLink, Icon, ResponsiveImage],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Welcome {
  protected readonly church = CHURCH;
  protected readonly image = IMAGES.anniversaryHighlight;
}
