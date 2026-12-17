import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideState, provideStore } from '@ngrx/store';
import { moviesFeature } from '../../store/movies/movies.reducer';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviesTypeCarouselComponent } from './movies-type-carousel.component';

describe('MoviesTypeCarouselComponent', () => {
  let component: MoviesTypeCarouselComponent;
  let fixture: ComponentFixture<MoviesTypeCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviesTypeCarouselComponent],
      providers: [provideRouter([]), provideStore(), provideState(moviesFeature), provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoviesTypeCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
