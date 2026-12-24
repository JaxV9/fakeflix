import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MovieGridComponent } from '../../components/movie-grid/movie-grid.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-all-movies',
  standalone: true,
  imports: [MovieGridComponent, NavbarComponent],
  templateUrl: './all-movies.component.html',
  styleUrl: './all-movies.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllMoviesComponent implements OnInit {
  readonly moviesService = inject(MoviesService);

  ngOnInit(): void {
    this.moviesService.loadAllMovies();
  }
}
