import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MoviesService } from '../../services/movies.service';
import { PosterCardComponent } from '../ui/poster-card/poster-card.component';

@Component({
  selector: 'app-trending-carousel',
  standalone: true,
  imports: [PosterCardComponent],
  templateUrl: './trending-carousel.component.html'
})
export class TrendingCarouselComponent {
  private moviesService = inject(MoviesService);
  private router = inject(Router);
  protected readonly trending = this.moviesService.trending;


  protected openMovie(id: number): void {
    this.router.navigate(['/movie', id]);
  }

  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }
}
