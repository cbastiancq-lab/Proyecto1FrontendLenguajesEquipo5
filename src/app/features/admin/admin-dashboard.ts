import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  template: `
    <section class="container-fluid">
      <div class="mb-4">
        <p class="text-uppercase text-muted small fw-semibold mb-2">Administracion</p>
        <h1 class="h2 mb-1">Admin dashboard</h1>
        <p class="text-muted mb-0">Resumen visual inicial para futuras herramientas internas.</p>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-md-6 col-xl-3">
          <article class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <p class="text-muted mb-1">Productos</p>
              <h2 class="h3 mb-0">0</h2>
            </div>
          </article>
        </div>
        <div class="col-md-6 col-xl-3">
          <article class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <p class="text-muted mb-1">Usuarios</p>
              <h2 class="h3 mb-0">0</h2>
            </div>
          </article>
        </div>
        <div class="col-md-6 col-xl-3">
          <article class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <p class="text-muted mb-1">Ordenes</p>
              <h2 class="h3 mb-0">0</h2>
            </div>
          </article>
        </div>
        <div class="col-md-6 col-xl-3">
          <article class="card border-0 shadow-sm h-100">
            <div class="card-body">
              <p class="text-muted mb-1">Ventas</p>
              <h2 class="h3 mb-0">CRC 0</h2>
            </div>
          </article>
        </div>
      </div>

      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <h2 class="h5">Pendiente de integracion</h2>
          <p class="text-muted mb-0">
            Las metricas, permisos y acciones administrativas se conectaran despues con el backend.
          </p>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminDashboardPageComponent {}
