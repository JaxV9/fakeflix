import { TestBed } from '@angular/core/testing';
import { EpisodeRowComponent } from './episode-row.component';

describe('EpisodeRowComponent', () => {
  it('should render the episode information', () => {
    const fixture = TestBed.createComponent(EpisodeRowComponent);
    fixture.componentRef.setInput('number', 1);
    fixture.componentRef.setInput('title', 'Épisode pilote');
    fixture.componentRef.setInput('duration', '48 min');
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Épisode pilote');
    expect(text).toContain('48 min');
  });
});
