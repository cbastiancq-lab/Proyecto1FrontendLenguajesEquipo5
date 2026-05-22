import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container">
      <div class="row justify-content-center">
        <div class="col-md-9 col-lg-6">
          <div class="card border-0 shadow-sm">
            <div class="card-body p-4 p-lg-5">
              <p class="text-uppercase text-muted small fw-semibold mb-2">Registro</p>
              <h1 class="h3 mb-4">Crear cuenta</h1>

              <form>
                <div class="row g-3">
                  <div class="col-md-6">
                    <label class="form-label" for="name">Nombre</label>
                    <input class="form-control" id="name" type="text" autocomplete="given-name" />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label" for="lastName">Apellido</label>
                    <input
                      class="form-control"
                      id="lastName"
                      type="text"
                      autocomplete="family-name"
                    />
                  </div>

                  <div class="col-12">
                    <label class="form-label" for="email">Correo electronico</label>
                    <input
                      class="form-control"
                      id="email"
                      type="email"
                      autocomplete="email"
                      placeholder="estudiante@universidad.edu"
                    />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label" for="password">Contrasena</label>
                    <input
                      class="form-control"
                      id="password"
                      type="password"
                      autocomplete="new-password"
                    />
                  </div>

                  <div class="col-md-6">
                    <label class="form-label" for="confirmPassword">Confirmar contrasena</label>
                    <input
                      class="form-control"
                      id="confirmPassword"
                      type="password"
                      autocomplete="new-password"
                    />
                  </div>
                </div>

                <button class="btn btn-primary w-100 mt-4" type="button">Crear cuenta</button>
              </form>

              <p class="text-muted small text-center mt-4 mb-0">
                Ya tienes cuenta?
                <a routerLink="/login">Inicia sesion</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPageComponent {}
