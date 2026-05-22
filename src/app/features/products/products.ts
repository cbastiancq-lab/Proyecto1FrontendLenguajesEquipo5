import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  template: `
    <section class="container-fluid">
      <div class="d-flex flex-column flex-md-row gap-3 justify-content-between mb-4">
        <div>
          <p class="text-uppercase text-muted small fw-semibold mb-2">Catalogo</p>
          <h1 class="h2 mb-1">Productos</h1>
          <p class="text-muted mb-0">Vista base para el futuro catalogo del ecommerce.</p>
        </div>

        <button class="btn btn-outline-primary align-self-start" type="button">
          Publicar producto
        </button>
      </div>

      <div class="row g-4">
        <div class="col-md-6 col-xl-4">
          <article class="card h-100 border-0 shadow-sm">
            <div class="placeholder-image rounded-top"></div>
            <div class="card-body">
              <span class="badge text-bg-light mb-2">Libros</span>
              <h2 class="h5">Libro de calculo</h2>
              <p class="text-muted">Producto de ejemplo para validar la estructura visual.</p>
              <strong class="text-primary">CRC 12.000</strong>
            </div>
          </article>
        </div>

        <div class="col-md-6 col-xl-4">
          <article class="card h-100 border-0 shadow-sm">
            <div class="placeholder-image rounded-top"></div>
            <div class="card-body">
              <span class="badge text-bg-light mb-2">Tecnologia</span>
              <h2 class="h5">Mouse inalambrico</h2>
              <p class="text-muted">Tarjeta estatica lista para conectarse a servicios.</p>
              <strong class="text-primary">CRC 8.500</strong>
            </div>
          </article>
        </div>

        <div class="col-md-6 col-xl-4">
          <article class="card h-100 border-0 shadow-sm">
            <div class="placeholder-image rounded-top"></div>
            <div class="card-body">
              <span class="badge text-bg-light mb-2">Universidad</span>
              <h2 class="h5">Bata de laboratorio</h2>
              <p class="text-muted">Ejemplo de articulo universitario dentro del catalogo.</p>
              <strong class="text-primary">CRC 15.000</strong>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .placeholder-image {
        aspect-ratio: 16 / 9;
        background:
          linear-gradient(135deg, rgba(13, 110, 253, 0.08), rgba(25, 135, 84, 0.12)), #f8f9fa;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsPageComponent {}
