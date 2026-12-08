import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NavLinkComponent } from './nav-link.component';

@Component({
  standalone: true,
  imports: [NavLinkComponent],
  template: `<a appNavLink disabled>Films</a>`,
})
class HostComponent {}

describe('NavLinkComponent', () => {
  it('should expose the disabled state', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('tabindex')).toBe('-1');
  });
});
