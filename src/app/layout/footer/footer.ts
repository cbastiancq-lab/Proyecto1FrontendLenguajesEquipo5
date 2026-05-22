import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-white border-top py-4">
      <div class="container-fluid d-flex flex-column flex-md-row gap-3 justify-content-between">
        <div>
          <strong>UniShop</strong>
          <p class="text-muted small mb-0">Base frontend para el ecommerce universitario.</p>
        </div>

        <nav class="d-flex flex-wrap gap-3 small">
          <a routerLink="/products">Productos</a>
          <a routerLink="/cart">Carrito</a>
          <a routerLink="/admin-dashboard">Admin</a>
        </nav>
      </div>
    </footer>
  `,
  styles: [
    `
      a {
        color: #495057;
        text-decoration: none;
      }

      a:hover {
        color: #0d6efd;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {}
