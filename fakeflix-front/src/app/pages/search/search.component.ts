import { ChangeDetectionStrategy, Component, computed, inject, input, OnChanges } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { debounceTime, Subject } from 'rxjs';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { NavbarComponent } from '../../components/ui/navbar/navbar.component';
import { PosterCardComponent } from '../../components/ui/poster-card/poster-card.component';
import { SearchFieldComponent } from '../../components/ui/search-field/search-field.component';
import { SkeletonComponent } from '../../components/ui/skeleton/skeleton.component';
import { MoviesService } from '../../services/movies.service';

const TYPING_DELAY_MS = 300;

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [
    ButtonComponent,
    NavbarComponent,
    PosterCardComponent,
    SearchFieldComponent,
    SkeletonComponent,
  ],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent implements OnChanges {
  readonly moviesService = inject(MoviesService);
  private router = inject(Router);

  // Bound from the ?q= query param, so that a search survives a reload or a back navigation
  readonly q = input<string>();

  protected readonly query = computed(() => this.q()?.trim() ?? '');
  protected readonly skeletonPosters = Array.from({ length: 12 }, (_, i) => i);

  private readonly typed$ = new Subject<string>();

  constructor() {
    this.typed$
      .pipe(debounceTime(TYPING_DELAY_MS), takeUntilDestroyed())
      .subscribe((value) => this.showResults(value));
  }

  ngOnChanges(): void {
    this.moviesService.search(this.query());
  }

  protected onType(value: string): void {
    this.typed$.next(value);
  }

  protected retry(): void {
    this.moviesService.search(this.query());
  }

  private showResults(query: string): void {
    this.router.navigate([], { queryParams: { q: query || null }, replaceUrl: true });
  }
}
