import { TestBed } from '@angular/core/testing';
import { SkeletonComponent } from './skeleton.component';

describe('SkeletonComponent', () => {
  it('should apply the variant and be hidden from assistive tech', () => {
    const fixture = TestBed.createComponent(SkeletonComponent);
    fixture.componentRef.setInput('variant', 'poster');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.dataset['variant']).toBe('poster');
    expect(host.getAttribute('aria-hidden')).toBe('true');
  });
});
