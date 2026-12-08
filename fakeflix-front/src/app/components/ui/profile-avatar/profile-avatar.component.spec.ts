import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ProfileAvatarComponent } from './profile-avatar.component';

@Component({
  standalone: true,
  imports: [ProfileAvatarComponent],
  template: `<button appProfileAvatar name="Profil" size="sm"></button>`,
})
class HostComponent {}

describe('ProfileAvatarComponent', () => {
  it('should keep the name accessible in small size', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const hidden = (fixture.nativeElement as HTMLElement).querySelector('.fx-visually-hidden');
    expect(hidden?.textContent).toBe('Profil');
  });
});
