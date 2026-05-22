import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container-fluid">
      <div class="row align-items-center g-4 py-4 py-lg-5">
        <div class="col-lg-7">
          <span class="badge text-bg-primary mb-3">Proyecto Equipo 5</span>
          <h1 class="display-5 fw-bold mb-3">Ecommerce universitario</h1>
          <p class="lead text-muted mb-4">
            Cascaron inicial del frontend para publicar productos, revisar el carrito y administrar
            la plataforma cuando se conecte Spring Boot.
          </p>

          <div class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary btn-lg" routerLink="/products"> Ver productos </a>
            <a class="btn btn-outline-primary btn-lg" routerLink="/register"> Crear cuenta </a>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="border bg-white rounded-3 p-4 p-lg-5 shadow-sm">
            <p class="text-uppercase text-muted small fw-semibold mb-2">Estado inicial</p>
            <h2 class="h4 mb-3">Listo para crecer por features</h2>
            <div class="d-grid gap-3">
              <div class="d-flex justify-content-between border-bottom pb-2">
                <span>Angular standalone</span>
                <strong>Activo</strong>
              </div>
              <div class="d-flex justify-content-between border-bottom pb-2">
                <span>Bootstrap</span>
                <strong>Configurado</strong>
              </div>
              <div class="d-flex justify-content-between">
                <span>Backend</span>
                <strong>Pendiente</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-3 pb-4">
        <div class="col-md-4">
          <article class="h-100 border bg-white rounded-3 p-4">
            <h3 class="h5">Catalogo</h3>
            <p class="text-muted mb-0">
              Vista base para listar productos universitarios sin filtros ni servicios todavia.
            </p>
          </article>
        </div>
        <div class="col-md-4">
          <article class="h-100 border bg-white rounded-3 p-4">
            <h3 class="h5">Carrito</h3>
            <p class="text-muted mb-0">
              Pantalla preparada para conectar estado y reglas de compra mas adelante.
            </p>
          </article>
        </div>
        <div class="col-md-4">
          <article class="h-100 border bg-white rounded-3 p-4">
            <h3 class="h5">Administracion</h3>
            <p class="text-muted mb-0">
              Dashboard inicial para organizar futuras funciones de gestion.
            </p>
          </article>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
