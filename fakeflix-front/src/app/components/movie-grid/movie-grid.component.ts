import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { MovieSummary } from '../../models/movie';
import { MoviesService } from '../../services/movies.service';
import { ButtonComponent } from '../ui/button/button.component';
import { PosterCardComponent } from '../ui/poster-card/poster-card.component';
import { SkeletonComponent } from '../ui/skeleton/skeleton.component';

@Component({
  selector: 'app-movie-grid',
  standalone: true,
  imports: [ButtonComponent, PosterCardComponent, SkeletonComponent],
  templateUrl: './movie-grid.component.html',
  styleUrl: './movie-grid.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieGridComponent {
  readonly moviesService = inject(MoviesService);

  // Undefined until the first page is loaded
  readonly movies = input.required<MovieSummary[] | undefined>();
  readonly failed = input<boolean>();
  readonly emptyMessage = input.required<string>();
  readonly errorMessage = input('Impossible de charger les films pour le moment.');
  // Series have no details page yet: their cards are not clickable
  readonly clickable = input(true);

  readonly endReached = output<void>();
  readonly retry = output<void>();

  private readonly pageEnd = viewChild<ElementRef<HTMLElement>>('pageEnd');
  private readonly movieCount = computed(() => this.movies()?.length ?? 0);

  protected readonly skeletonPosters = Array.from({ length: 12 }, (_, i) => i);

  constructor() {
    effect((onCleanup) => {
      const pageEnd = this.pageEnd()?.nativeElement;
      // A new observer after each page: it fires again if the end of the list is still on screen
      this.movieCount();
      if (!pageEnd) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) this.endReached.emit();
        },
        { rootMargin: '0px 0px 200px 0px' },
      );
      observer.observe(pageEnd);
      onCleanup(() => observer.disconnect());
    });
  }
}
