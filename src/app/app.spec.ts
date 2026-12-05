import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app and render DeployAlien header and footer', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance).toBeTruthy();

    const headerText = compiled.querySelector('header')?.textContent ?? '';
    expect(headerText).toContain('DeployAlien');
    expect(headerText).toContain('Home');
    expect(headerText).toContain('Learning Path');
    expect(headerText).toContain('Docs');
    expect(headerText).toContain('Labs');
    expect(headerText).toContain('Fork');

    const footerText = compiled.querySelector('footer')?.textContent ?? '';
    expect(footerText).toContain('DeployAlien');
    expect(footerText).not.toContain('Open-source daily learning hub hosted on GitHub Pages');
  });
});
