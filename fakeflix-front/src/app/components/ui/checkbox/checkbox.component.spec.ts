import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CheckboxComponent } from './checkbox.component';

@Component({
  standalone: true,
  imports: [CheckboxComponent, ReactiveFormsModule],
  template: `<app-checkbox [formControl]="control">Se souvenir de moi</app-checkbox>`,
})
class HostComponent {
  control = new FormControl(false);
}

describe('CheckboxComponent', () => {
  it('should toggle when the label is clicked', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement).querySelector('label')!.click();

    expect(fixture.componentInstance.control.value).toBeTrue();
  });
});
