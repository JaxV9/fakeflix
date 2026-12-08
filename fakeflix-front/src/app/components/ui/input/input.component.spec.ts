import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from './input.component';

@Component({
  standalone: true,
  imports: [InputComponent, ReactiveFormsModule],
  template: `<app-input label="Adresse e-mail" helper="Aide" [error]="error" [formControl]="control" />`,
})
class HostComponent {
  control = new FormControl('a@b.fr');
  error = '';
}

describe('InputComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let field: HTMLInputElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    field = (fixture.nativeElement as HTMLElement).querySelector('input')!;
  });

  it('should stay in sync with the form control', () => {
    expect(field.value).toBe('a@b.fr');

    field.value = 'c@d.fr';
    field.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.control.value).toBe('c@d.fr');

    fixture.componentInstance.control.disable();
    fixture.detectChanges();
    expect(field.disabled).toBeTrue();
  });

  it('should replace the helper with the error', () => {
    fixture.componentInstance.error = 'Adresse invalide';
    fixture.detectChanges();

    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Adresse invalide');
    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('Aide');
  });
});
