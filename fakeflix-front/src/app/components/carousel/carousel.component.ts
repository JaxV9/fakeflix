import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { MovieSummary } from '../../models/movie';
import { PosterCardComponent } from '../ui/poster-card/poster-card.component';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [PosterCardComponent],
  templateUrl: './carousel.component.html'
})
export class CarouselComponent {
  private router = inject(Router);

  readonly title = input.required<string>();
  readonly movies = input.required<MovieSummary[]>();

  protected openMovie(id: number): void {
    this.router.navigate(['/movie', id]);
  }

  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }
}
