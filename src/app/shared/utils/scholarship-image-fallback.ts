export const SCHOLARSHIP_IMAGE_FALLBACK = '/images/imlan.jpeg';

export function setScholarshipImageFallback(event: Event): void {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || image.dataset['fallbackApplied']) return;

  image.dataset['fallbackApplied'] = 'true';
  image.src = SCHOLARSHIP_IMAGE_FALLBACK;
}
