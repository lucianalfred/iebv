import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Bloco tipográfico: palavras gigantes preenchidas com a fotografia da cruz do 15.º aniversário. */
@Component({
  selector: 'app-faith',
  template: `
    <section class="section faith" aria-labelledby="faith-title">
      <div class="container">
        <h2 id="faith-title" class="visually-hidden">A nossa vida em comunhão</h2>
        <p class="script heading" aria-hidden="true">A nossa vida <br /><span>em comunhão</span></p>
        <p class="words" [style.--fill]="fill">
          @for (w of words; track w) {
            <span class="w">{{ w }}<span class="dot" aria-hidden="true">●</span></span> 
          }
        </p>
      </div>
    </section>
  `,
  styles: `
    .faith { padding-top: clamp(2rem, 5vw, 4rem); overflow: hidden; }
    .heading { position: relative; z-index: 1; margin: 0 0 -0.3em; }
    .heading span { padding-left: 1.4em; }
    .words {
      /* padding-top: os acentos da 1.ª linha (Ã, Ç) ficam acima da caixa e perder-se-iam no clip */
      margin: -.12em 0 0; padding-top: .16em; font-family: var(--font-display); text-transform: uppercase;
      font-size: clamp(3.4rem, 12.5vw, 10.5rem); line-height: .96; letter-spacing: .005em;
      color: var(--navy);
      background: var(--navy) var(--fill) center / cover no-repeat;
      -webkit-background-clip: text; background-clip: text; color: transparent;
    }
    .w { white-space: nowrap; }
    .dot { display: inline-block; margin: 0 .12em; font-size: .3em; vertical-align: .9em; }
    @supports not ((-webkit-background-clip: text) or (background-clip: text)) {
      .words { color: var(--navy); background: none; }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Faith {
  protected readonly words = ['Louvor', 'Oração', 'Palavra', 'Comunhão', 'Serviço'];
  /** Textura desfocada da cruz luminosa do cartaz do 15.º aniversário (sem texto legível). */
  protected readonly fill = `url('/images/textura-cruz-1200.webp')`;
}
