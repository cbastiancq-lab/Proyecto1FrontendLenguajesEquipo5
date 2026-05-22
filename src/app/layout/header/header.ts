import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="navbar navbar-expand bg-white border-bottom app-header">
      <div class="container-fluid gap-3">
        <a class="navbar-brand fw-bold text-primary" routerLink="/"> UniShop </a>

        <nav class="d-flex flex-wrap align-items-center gap-2 ms-auto">
          <a
            class="nav-link px-2"
            routerLink="/"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }"
          >
            Inicio
          </a>
          <a class="nav-link px-2" routerLink="/products" routerLinkActive="active"> Productos </a>
          <a class="nav-link px-2" routerLink="/cart" routerLinkActive="active"> Carrito </a>
          <a class="btn btn-outline-primary btn-sm" routerLink="/login"> Ingresar </a>
        </nav>
      </div>
    </header>
  `,
  styles: [
    `
      .app-header {
        min-height: 64px;
        position: sticky;
        top: 0;
        z-index: 1020;
      }

      .navbar-brand {
        letter-spacing: 0;
      }

      .nav-link {
        color: #495057;
        font-weight: 500;
      }

      .nav-link:hover,
      .nav-link.active {
        color: #0d6efd;
      }

      @media (max-width: 575.98px) {
        .container-fluid {
          align-items: flex-start;
          flex-direction: column;
        }

        nav {
          margin-left: 0 !important;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {}
