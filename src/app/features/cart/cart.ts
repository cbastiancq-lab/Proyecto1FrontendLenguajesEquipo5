import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container-fluid">
      <div class="mb-4">
        <p class="text-uppercase text-muted small fw-semibold mb-2">Compra</p>
        <h1 class="h2 mb-1">Carrito</h1>
        <p class="text-muted mb-0">Pantalla inicial, sin estado ni reglas de negocio todavia.</p>
      </div>

      <div class="row g-4">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm">
            <div class="card-body p-5 text-center">
              <h2 class="h4">Tu carrito esta vacio</h2>
              <p class="text-muted mb-4">
                Aqui se mostraran los productos seleccionados cuando se implemente la logica.
              </p>
              <a class="btn btn-primary" routerLink="/products"> Explorar productos </a>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card border-0 shadow-sm">
            <div class="card-body">
              <h2 class="h5 mb-3">Resumen</h2>
              <div class="d-flex justify-content-between border-bottom py-2">
                <span class="text-muted">Subtotal</span>
                <strong>CRC 0</strong>
              </div>
              <div class="d-flex justify-content-between py-2">
                <span class="text-muted">Total</span>
                <strong>CRC 0</strong>
              </div>
              <button class="btn btn-outline-secondary w-100 mt-3" type="button" disabled>
                Checkout pendiente
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPageComponent {}
