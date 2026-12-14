import { Component, inject } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { PosterCardComponent } from '../ui/poster-card/poster-card.component';

@Component({
  selector: 'app-trending-carousel',
  standalone: true,
  imports: [PosterCardComponent],
  templateUrl: './trending-carousel.component.html',
  styleUrl: './trending-carousel.component.css'
})
export class TrendingCarouselComponent {
  private moviesService = inject(MoviesService);
  protected readonly trending = this.moviesService.trending;


  protected year(releaseDate: string): string | null {
    return releaseDate ? releaseDate.slice(0, 4) : null;
  }
}
