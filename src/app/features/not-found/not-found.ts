import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container">
      <div class="row justify-content-center py-5">
        <div class="col-md-7 text-center">
          <p class="display-1 fw-bold text-primary mb-0">404</p>
          <h1 class="h3 mb-3">Pagina no encontrada</h1>
          <p class="text-muted mb-4">La ruta solicitada no existe dentro del frontend.</p>
          <a class="btn btn-primary" routerLink="/"> Volver al inicio </a>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundPageComponent {}
