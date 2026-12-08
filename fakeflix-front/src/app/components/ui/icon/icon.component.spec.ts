import { TestBed } from '@angular/core/testing';
import { IconComponent } from './icon.component';

describe('IconComponent', () => {
  it('should point to the matching svg and apply the size', () => {
    const fixture = TestBed.createComponent(IconComponent);
    fixture.componentRef.setInput('name', 'play');
    fixture.componentRef.setInput('size', 18);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.style.maskImage).toContain('icons/play.svg');
    expect(host.style.width).toBe('18px');
  });
});
