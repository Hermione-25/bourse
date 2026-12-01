import { Component, computed, input, signal } from '@angular/core';

const COUNTRY_FALLBACKS: Record<string, string> = {
  turkey: '/images/turkey.jpg',
  turquie: '/images/turquie.jpg',
  'saudi arabia': '/images/saudi-arabia.jpg',
  israel: '/images/israel.jpg',
};

@Component({
  selector: 'app-scholarship-image',
  standalone: true,
  template: `
    <div class="h-full w-full overflow-hidden bg-[var(--color-light)]">
      @if (image() && failedImage() !== image()) {
        <img
          [src]="image()"
          alt=""
          class="h-full w-full object-cover"
          (error)="onImageError()" />
      } @else if (countryFallback() && failedFallback() !== countryFallback()) {
        <img
          [src]="countryFallback()"
          alt=""
          class="h-full w-full object-cover"
          (error)="onFallbackError()" />
      } @else {
        <img
          src="/derriere.png"
          alt=""
          class="h-full w-full object-cover" />
      }
    </div>
  `,
})
export class ScholarshipImageComponent {
  readonly image = input<string | null | undefined>(null);
  readonly country = input<string | null | undefined>(null);
  readonly failedImage = signal<string | null>(null);
  readonly failedFallback = signal<string | null>(null);
  readonly countryFallback = computed(() => {
    const country = this.country()?.trim().toLowerCase();
    return country ? COUNTRY_FALLBACKS[country] ?? null : null;
  });

  onImageError(): void {
    const image = this.image();
    if (image) this.failedImage.set(image);
  }

  onFallbackError(): void {
    const fallback = this.countryFallback();
    if (fallback) this.failedFallback.set(fallback);
  }
}
