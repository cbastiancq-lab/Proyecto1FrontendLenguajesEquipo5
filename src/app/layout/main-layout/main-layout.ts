import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FooterComponent } from '../footer/footer';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent, FooterComponent],
  template: `
    <div class="app-shell">
      <app-header />

      <div class="app-shell__body">
        <app-sidebar class="app-shell__sidebar" />

        <main class="app-shell__content">
          <router-outlet />
        </main>
      </div>

      <app-footer />
    </div>
  `,
  styles: [
    `
      .app-shell {
        display: flex;
        min-height: 100vh;
        flex-direction: column;
        background-color: #f6f7fb;
      }

      .app-shell__body {
        display: flex;
        flex: 1;
        width: 100%;
      }

      .app-shell__sidebar {
        flex: 0 0 260px;
      }

      .app-shell__content {
        flex: 1;
        min-width: 0;
        padding: 2rem;
      }

      @media (max-width: 991.98px) {
        .app-shell__sidebar {
          display: none;
        }

        .app-shell__content {
          padding: 1.25rem;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {}
