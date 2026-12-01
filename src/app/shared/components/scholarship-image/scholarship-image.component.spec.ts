import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ScholarshipImageComponent } from './scholarship-image.component';

describe('ScholarshipImageComponent', () => {
  it('uses the country fallback when the scholarship image fails', async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipImageComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ScholarshipImageComponent);
    fixture.componentRef.setInput('image', 'https://scholyhub.com/broken.jpg');
    fixture.componentRef.setInput('country', 'Turkey');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('img')!.getAttribute('src')).toBe('/images/turkey.jpg');
  });

  it('uses the local generic fallback when no country image is available', async () => {
    await TestBed.configureTestingModule({
      imports: [ScholarshipImageComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ScholarshipImageComponent);
    fixture.componentRef.setInput('image', 'https://scholyhub.com/broken.jpg');
    fixture.componentRef.setInput('country', 'Pakistan');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('img')!.getAttribute('src')).toBe('/derriere.png');
  });
});
