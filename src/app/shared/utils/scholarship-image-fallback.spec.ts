import { describe, expect, it } from 'vitest';
import {
  SCHOLARSHIP_IMAGE_FALLBACK,
  setScholarshipImageFallback,
} from './scholarship-image-fallback';

describe('setScholarshipImageFallback', () => {
  it('replaces a failed image with the local fallback only once', () => {
    const image = document.createElement('img');
    image.src = 'https://scholyhub.com/unavailable.jpg';
    image.addEventListener('error', setScholarshipImageFallback);

    image.dispatchEvent(new Event('error'));
    expect(image.getAttribute('src')).toBe(SCHOLARSHIP_IMAGE_FALLBACK);

    image.dispatchEvent(new Event('error'));
    expect(image.getAttribute('src')).toBe(SCHOLARSHIP_IMAGE_FALLBACK);
  });
});
