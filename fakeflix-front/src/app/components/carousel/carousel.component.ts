import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MovieSummary } from '../../models/movie';
import { PosterCardComponent } from '../ui/poster-card/poster-card.component';
import { SeeAllLinkComponent } from '../ui/see-all-link/see-all-link.component';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [RouterLink, PosterCardComponent, SeeAllLinkComponent],
  templateUrl: './carousel.component.html'
})
export class CarouselComponent {
  private router = inject(Router);

  readonly title = input.required<string>();
  readonly movies = input.required<MovieSummary[]>();
  // The "Voir plus" link is only displayed when a target is given
  readonly seeAllLink = input<string>();

  protected openMovie(id: number): void {
    this.router.navigate(['/movie', id]);
  }

  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }
}
