import { ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { GALLERY, GALLERY_FILTERS } from '../../../../core/data/gallery';
import { GalleryCategory } from '../../../../core/models/content.models';
import { Icon } from '../../../../shared/components/icon/icon';
import { ResponsiveImage } from '../../../../shared/components/responsive-image/responsive-image';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-gallery',
  imports: [Icon, ResponsiveImage, SectionHeading],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gallery {
  protected readonly filters = GALLERY_FILTERS;
  protected readonly filter = signal<GalleryCategory | 'todas'>('todas');
  protected readonly items = computed(() =>
    this.filter() === 'todas' ? GALLERY : GALLERY.filter((i) => i.category === this.filter()),
  );

  protected readonly current = signal<number | null>(null);
  protected readonly currentItem = computed(() => {
    const i = this.current();
    return i === null ? null : this.items()[i];
  });

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected openAt(index: number): void {
    this.current.set(index);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected step(delta: number): void {
    const n = this.items().length;
    this.current.update((i) => (i === null ? 0 : (i + delta + n) % n));
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') this.step(1);
    if (event.key === 'ArrowLeft') this.step(-1);
  }

  /** Fecha ao clicar fora da imagem (no fundo do dialog). */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
