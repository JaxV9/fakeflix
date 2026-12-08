import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import componentDocs from './component-docs.json';
import { DocComponent } from './doc.component';

describe('DocComponent', () => {
  it('should render a name, a description and an example for every documented component', () => {
    TestBed.configureTestingModule({ imports: [DocComponent], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(DocComponent);
    fixture.detectChanges();

    const sections: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('section'));
    expect(sections.length).toBe(componentDocs.length);
    sections.forEach((section, index) => {
      const doc = componentDocs[index];
      expect(section.querySelector('h2')?.textContent).toContain(doc.name);
      expect(section.querySelector('.description')?.textContent).toContain(doc.description);
      expect(section.querySelector('.example')?.children.length).withContext(doc.id).toBeGreaterThan(0);
    });
  });
});
