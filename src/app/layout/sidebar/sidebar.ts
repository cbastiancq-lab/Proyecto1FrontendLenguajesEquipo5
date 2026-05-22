import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="app-sidebar border-end bg-white">
      <div class="p-4 border-bottom">
        <p class="text-uppercase text-muted small fw-semibold mb-1">Navegacion</p>
        <h2 class="h6 mb-0">Ecommerce universitario</h2>
      </div>

      <nav class="nav flex-column p-3 gap-1">
        <a
          class="nav-link"
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
        >
          Inicio
        </a>
        <a class="nav-link" routerLink="/products" routerLinkActive="active"> Productos </a>
        <a class="nav-link" routerLink="/cart" routerLinkActive="active"> Carrito </a>
        <a class="nav-link" routerLink="/login" routerLinkActive="active"> Login </a>
        <a class="nav-link" routerLink="/register" routerLinkActive="active"> Registro </a>
        <a class="nav-link" routerLink="/admin-dashboard" routerLinkActive="active">
          Admin dashboard
        </a>
      </nav>
    </aside>
  `,
  styles: [
    `
      .app-sidebar {
        height: 100%;
        min-height: calc(100vh - 64px);
      }

      .nav-link {
        border-radius: 0.5rem;
        color: #495057;
        font-weight: 500;
      }

      .nav-link:hover {
        background-color: #f1f5ff;
        color: #0d6efd;
      }

      .nav-link.active {
        background-color: #e7f1ff;
        color: #0d6efd;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {}
