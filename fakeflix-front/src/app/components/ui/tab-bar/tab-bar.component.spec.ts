import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TabBarComponent } from './tab-bar.component';

describe('TabBarComponent', () => {
  it('should render one tab per navigation item', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(TabBarComponent);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('a').length).toBe(4);
  });
});
