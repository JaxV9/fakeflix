import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MovieGridComponent } from '../../components/movie-grid/movie-grid.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-all-series',
  standalone: true,
  imports: [MovieGridComponent, NavbarComponent],
  templateUrl: './all-series.component.html',
  styleUrl: './all-series.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllSeriesComponent implements OnInit {
  readonly moviesService = inject(MoviesService);

  ngOnInit(): void {
    this.moviesService.loadAllTv();
  }
}
