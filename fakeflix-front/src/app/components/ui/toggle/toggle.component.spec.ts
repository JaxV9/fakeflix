import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ToggleComponent } from './toggle.component';

@Component({
  standalone: true,
  imports: [ToggleComponent, ReactiveFormsModule],
  template: `<app-toggle label="Lecture automatique" [formControl]="control" />`,
})
class HostComponent {
  control = new FormControl(false);
}

describe('ToggleComponent', () => {
  it('should update the form control on click', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button')!;

    button.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.control.value).toBeTrue();
    expect(button.getAttribute('aria-checked')).toBe('true');
  });
});
