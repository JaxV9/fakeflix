import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThumbCardComponent } from './thumb-card.component';

@Component({
  standalone: true,
  imports: [ThumbCardComponent],
  template: `<button appThumbCard title="Titre · S1 É3" progress="140"></button>`,
})
class HostComponent {}

describe('ThumbCardComponent', () => {
  it('should clamp the progress to 100 %', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const bar = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.bar')!;
    expect(bar.style.width).toBe('100%');
  });
});
