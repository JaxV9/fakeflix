import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  it('should render the four links and emit the search text', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(NavbarComponent);
    let query = '';
    fixture.componentInstance.searchChange.subscribe((value) => (query = value));
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('a[appNavLink]').length).toBe(4);

    const field = host.querySelector('input')!;
    field.value = 'dune';
    field.dispatchEvent(new Event('input'));
    expect(query).toBe('dune');
  });
});
