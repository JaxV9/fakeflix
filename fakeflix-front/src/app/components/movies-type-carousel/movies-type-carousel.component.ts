import { Component, inject } from '@angular/core';
import { PosterCardComponent } from '../ui/poster-card/poster-card.component';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movies-type-carousel',
  standalone: true,
  imports: [PosterCardComponent],
  templateUrl: './movies-type-carousel.component.html',
  styleUrl: './movies-type-carousel.component.css'
})
export class MoviesTypeCarouselComponent {
  private moviesService = inject(MoviesService);
  protected readonly moviesType = this.moviesService.moviesType;
}
