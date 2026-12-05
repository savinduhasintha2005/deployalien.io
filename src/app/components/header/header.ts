import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_CONFIG } from '../../data/site-config';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header {
  readonly theme = inject(ThemeService);
  readonly config = SITE_CONFIG;
  readonly mobileMenuOpen = signal(false);

  readonly navItems = [
    { label: 'Home', path: '/' },
    { label: 'Learning Path', path: '/learning-path' },
    { label: 'Docs', path: '/docs' },
    { label: 'Labs', path: '/labs' },
  ];

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
