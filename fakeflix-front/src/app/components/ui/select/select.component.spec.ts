import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectComponent } from './select.component';

@Component({
  standalone: true,
  imports: [SelectComponent, ReactiveFormsModule],
  template: `<app-select label="Genre" [options]="options" [formControl]="control" />`,
})
class HostComponent {
  options = [
    { value: '28', label: 'Action' },
    { value: '878', label: 'Science-fiction' },
  ];
  control = new FormControl('878');
}

describe('SelectComponent', () => {
  it('should show the initial value and propagate changes', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const select = (fixture.nativeElement as HTMLElement).querySelector('select')!;
    expect(select.value).toBe('878');

    select.value = '28';
    select.dispatchEvent(new Event('change'));
    expect(fixture.componentInstance.control.value).toBe('28');
  });
});
