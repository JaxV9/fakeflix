import { TestBed } from '@angular/core/testing';
import { LogoComponent } from './logo.component';

describe('LogoComponent', () => {
  it('should hide the wordmark in mark variant', () => {
    const fixture = TestBed.createComponent(LogoComponent);
    fixture.componentRef.setInput('variant', 'mark');
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('.word')).toBeNull();
  });
});
