import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';

@Component({
  standalone: true,
  imports: [ButtonComponent],
  template: `<button appButton variant="ghost" icon="play">Lecture</button>`,
})
class HostComponent {}

describe('ButtonComponent', () => {
  it('should render the label, the icon and the variant', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.textContent?.trim()).toBe('Lecture');
    expect(button.querySelector('app-icon')).not.toBeNull();
    expect(button.dataset['variant']).toBe('ghost');
  });
});
