import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-5">
          <div class="card border-0 shadow-sm">
            <div class="card-body p-4 p-lg-5">
              <p class="text-uppercase text-muted small fw-semibold mb-2">Acceso</p>
              <h1 class="h3 mb-4">Iniciar sesion</h1>

              <form>
                <div class="mb-3">
                  <label class="form-label" for="email">Correo electronico</label>
                  <input
                    class="form-control"
                    id="email"
                    type="email"
                    autocomplete="email"
                    placeholder="estudiante@universidad.edu"
                  />
                </div>

                <div class="mb-4">
                  <label class="form-label" for="password">Contrasena</label>
                  <input
                    class="form-control"
                    id="password"
                    type="password"
                    autocomplete="current-password"
                    placeholder="Ingresa tu contrasena"
                  />
                </div>

                <button class="btn btn-primary w-100" type="button">Iniciar sesion</button>
              </form>

              <p class="text-muted small text-center mt-4 mb-0">
                No tienes cuenta?
                <a routerLink="/register">Registrate</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {}
