import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, input, OnChanges, viewChild } from '@angular/core';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { PosterCardComponent } from '../../components/ui/poster-card/poster-card.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-genre-movies',
  standalone: true,
  imports: [ButtonComponent, NavbarComponent, PosterCardComponent, SkeletonComponent],
  templateUrl: './genre-movies.component.html',
  styleUrl: './genre-movies.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenreMoviesComponent implements OnChanges {
  readonly moviesService = inject(MoviesService);

  // Bound from the :typeId route param
  readonly typeId = input.required<string>();

  protected readonly genreName = computed(
    () => this.moviesService.moviesType().find((type) => type.id === Number(this.typeId()))?.name,
  );
  protected readonly movies = computed(() => this.moviesService.discoverMovies()[Number(this.typeId())]);

  protected readonly failed = computed(() => this.moviesService.discoverErrors()[Number(this.typeId())]);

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
          if (entry.isIntersecting) this.loadMore();
        },
        { rootMargin: '0px 0px 200px 0px' },
      );
      observer.observe(pageEnd);
      onCleanup(() => observer.disconnect());
    });
  }

  ngOnChanges(): void {
    this.moviesService.loadDiscoverMovies(Number(this.typeId()));
  }

  private loadMore(): void {
    this.moviesService.loadNextDiscoverMovies(Number(this.typeId()));
  }

  protected retry(): void {
    this.moviesService.retryDiscoverMovies(Number(this.typeId()));
  }
}
