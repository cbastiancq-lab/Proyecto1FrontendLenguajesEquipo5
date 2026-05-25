import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';

const DEMO_USER_ID = 1;

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="container-fluid py-4">
      <div class="mb-4">
        <p class="text-uppercase text-muted small fw-semibold mb-2">Compra</p>
        <h1 class="h2 mb-1">Carrito</h1>
        <p class="text-muted mb-0">Revisá tus productos antes de confirmar la compra.</p>
      </div>

      @if (cart.error()) {
        <div class="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
          <span>{{ cart.error() }}</span>
          <button type="button" class="btn-close" (click)="cart.clearError()"></button>
        </div>
      }

      @if (checkoutSuccess()) {
        <div class="alert alert-success" role="alert">
          ¡Compra confirmada! Orden #{{ checkoutSuccess() }} generada con éxito.
        </div>
      }

      <div class="row g-4">
        <div class="col-lg-8">
          @if (cart.loading()) {
            <div class="card border-0 shadow-sm">
              <div class="card-body p-5 text-center">
                <div class="spinner-border text-primary" role="status"></div>
                <p class="text-muted mt-3 mb-0">Cargando carrito…</p>
              </div>
            </div>
          } @else if (cart.isEmpty()) {
            <div class="card border-0 shadow-sm">
              <div class="card-body p-5 text-center">
                <h2 class="h4">Tu carrito está vacío</h2>
                <p class="text-muted mb-4">
                  Agregá productos desde el catálogo para iniciar una compra.
                </p>
                <a class="btn btn-primary" routerLink="/products">Explorar productos</a>
              </div>
            </div>
          } @else {
            <div class="card border-0 shadow-sm">
              <div class="card-body p-0">
                <div class="table-responsive">
                  <table class="table table-hover align-middle mb-0">
                    <thead class="table-light">
                      <tr>
                        <th class="ps-4">Producto</th>
                        <th class="text-end">Precio</th>
                        <th class="text-center" style="width: 180px;">Cantidad</th>
                        <th class="text-end">Subtotal</th>
                        <th class="text-end pe-4"></th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (item of cart.items(); track item.productId) {
                        <tr>
                          <td class="ps-4">
                            <div class="fw-semibold">{{ item.productName }}</div>
                            <small class="text-muted">Cod: {{ item.productId }}</small>
                          </td>
                          <td class="text-end">CRC {{ item.unitPrice | number: '1.0-2' }}</td>
                          <td class="text-center">
                            <div class="btn-group btn-group-sm" role="group">
                              <button
                                type="button"
                                class="btn btn-outline-secondary"
                                [disabled]="item.quantity <= 1"
                                (click)="decrement(item.productId, item.quantity)"
                              >
                                −
                              </button>
                              <span class="btn btn-outline-secondary disabled">{{ item.quantity }}</span>
                              <button
                                type="button"
                                class="btn btn-outline-secondary"
                                [disabled]="item.quantity >= item.stockAvailable"
                                (click)="increment(item.productId, item.quantity)"
                              >
                                +
                              </button>
                            </div>
                            @if (item.quantity >= item.stockAvailable) {
                              <div class="small text-warning mt-1">Stock máximo alcanzado</div>
                            }
                          </td>
                          <td class="text-end fw-semibold">CRC {{ item.subtotal | number: '1.0-2' }}</td>
                          <td class="text-end pe-4">
                            <button
                              type="button"
                              class="btn btn-sm btn-outline-danger"
                              (click)="remove(item.productId)"
                              title="Eliminar"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
                <div class="d-flex justify-content-between p-3 border-top">
                  <button
                    type="button"
                    class="btn btn-link text-danger"
                    (click)="clear()"
                  >
                    Vaciar carrito
                  </button>
                  <a routerLink="/products" class="btn btn-outline-secondary">Seguir comprando</a>
                </div>
              </div>
            </div>
          }
        </div>

        <div class="col-lg-4">
          <div class="card border-0 shadow-sm">
            <div class="card-body">
              <h2 class="h5 mb-3">Resumen</h2>
              <div class="d-flex justify-content-between py-2">
                <span class="text-muted">Productos</span>
                <strong>{{ cart.totals().itemCount }}</strong>
              </div>
              <div class="d-flex justify-content-between py-2 border-bottom">
                <span class="text-muted">Subtotal</span>
                <strong>CRC {{ cart.totals().subtotal | number: '1.0-2' }}</strong>
              </div>
              <div class="d-flex justify-content-between py-2">
                <span class="text-muted">Impuesto (13%)</span>
                <strong>CRC {{ cart.totals().tax | number: '1.0-2' }}</strong>
              </div>
              <div class="d-flex justify-content-between py-2 border-top mt-2">
                <span class="fw-semibold">Total</span>
                <strong class="text-primary fs-5">
                  CRC {{ cart.totals().total | number: '1.0-2' }}
                </strong>
              </div>
              <button
                class="btn btn-primary w-100 mt-3"
                type="button"
                [disabled]="cart.isEmpty() || checkingOut()"
                (click)="checkout()"
              >
                @if (checkingOut()) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                  Procesando…
                } @else {
                  Confirmar compra
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPageComponent implements OnInit {
  protected readonly cart = inject(CartService);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  protected readonly checkingOut = signal(false);
  protected readonly checkoutSuccess = signal<number | null>(null);

  ngOnInit(): void {
    this.cart.load(DEMO_USER_ID).subscribe();
  }

  protected increment(productId: number, currentQty: number): void {
    this.cart.updateQuantity(DEMO_USER_ID, productId, currentQty + 1).subscribe();
  }

  protected decrement(productId: number, currentQty: number): void {
    if (currentQty <= 1) return;
    this.cart.updateQuantity(DEMO_USER_ID, productId, currentQty - 1).subscribe();
  }

  protected remove(productId: number): void {
    this.cart.remove(DEMO_USER_ID, productId).subscribe();
  }

  protected clear(): void {
    if (!confirm('¿Vaciar el carrito completo?')) return;
    this.cart.clear(DEMO_USER_ID).subscribe();
  }

  protected checkout(): void {
    this.checkingOut.set(true);
    this.orderService.checkout({ userId: DEMO_USER_ID }).subscribe({
      next: (order) => {
        this.checkoutSuccess.set(order.id);
        this.checkingOut.set(false);
        this.cart.load(DEMO_USER_ID).subscribe();
      },
      error: () => {
        this.checkingOut.set(false);
      },
    });
  }
}
