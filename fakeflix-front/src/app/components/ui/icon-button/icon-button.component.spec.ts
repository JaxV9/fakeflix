import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IconButtonComponent } from './icon-button.component';

@Component({
  standalone: true,
  imports: [IconButtonComponent],
  template: `<button appIconButton icon="plus" aria-label="Ajouter"></button>`,
})
class HostComponent {}

describe('IconButtonComponent', () => {
  it('should render the icon with default variant and size', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(button.querySelector('app-icon')).not.toBeNull();
    expect(button.dataset['variant']).toBe('filled');
    expect(button.dataset['size']).toBe('md');
  });
});
