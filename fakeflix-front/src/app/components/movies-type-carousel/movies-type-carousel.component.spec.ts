import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviesTypeCarouselComponent } from './movies-type-carousel.component';

describe('MoviesTypeCarouselComponent', () => {
  let component: MoviesTypeCarouselComponent;
  let fixture: ComponentFixture<MoviesTypeCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviesTypeCarouselComponent]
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
