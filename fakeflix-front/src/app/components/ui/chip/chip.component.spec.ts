import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ChipComponent } from './chip.component';

@Component({
  standalone: true,
  imports: [ChipComponent],
  template: `<button appChip [selected]="selected">Science-fiction</button>`,
})
class HostComponent {
  selected = false;
}

describe('ChipComponent', () => {
  it('should reflect the selection with aria-pressed', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const chip = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(chip.getAttribute('aria-pressed')).toBe('false');

    fixture.componentInstance.selected = true;
    fixture.detectChanges();
    expect(chip.getAttribute('aria-pressed')).toBe('true');
  });
});
