import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PosterCardComponent } from './poster-card.component';

describe('PosterCardComponent', () => {
  it('should format the metadata, link to the movie and disable playback', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(PosterCardComponent);
    fixture.componentRef.setInput('title', 'Titre du film');
    fixture.componentRef.setInput('rating', 8.24);
    fixture.componentRef.setInput('year', 2024);
    fixture.componentRef.setInput('genre', 'Sci-Fi');
    fixture.componentRef.setInput('link', '/movie/1');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.rating')?.textContent).toBe('8,2');
    expect(host.querySelector('.meta')?.textContent).toContain('2024 Sci-Fi');

    expect(host.querySelector('a')?.getAttribute('href')).toBe('/movie/1');
    expect(host.querySelector<HTMLButtonElement>('[aria-label="Lecture"]')!.disabled).toBeTrue();
  });
});
