import { TestBed } from '@angular/core/testing';
import { PosterCardComponent } from './poster-card.component';

describe('PosterCardComponent', () => {
  it('should format the metadata and emit the play action', () => {
    const fixture = TestBed.createComponent(PosterCardComponent);
    fixture.componentRef.setInput('title', 'Titre du film');
    fixture.componentRef.setInput('rating', 8.24);
    fixture.componentRef.setInput('year', 2024);
    fixture.componentRef.setInput('genre', 'Sci-Fi');
    let played = false;
    fixture.componentInstance.playClick.subscribe(() => (played = true));
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.rating')?.textContent).toBe('8,2');
    expect(host.querySelector('.meta')?.textContent).toContain('2024 · Sci-Fi');

    host.querySelector<HTMLButtonElement>('[aria-label="Lecture"]')!.click();
    expect(played).toBeTrue();
  });
});
