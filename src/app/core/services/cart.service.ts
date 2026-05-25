import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../config/environment';
import { CartAddRequest, CartItem, CartTotals } from '../models/cart.model';

const TAX_RATE = 0.13;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/cart-items`;

  private readonly _items = signal<CartItem[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly items = this._items.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly totals = computed<CartTotals>(() => {
    const subtotal = this._items().reduce((acc, it) => acc + it.subtotal, 0);
    const tax = +(subtotal * TAX_RATE).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);
    const itemCount = this._items().reduce((acc, it) => acc + it.quantity, 0);
    return { subtotal, tax, total, itemCount };
  });

  readonly isEmpty = computed(() => this._items().length === 0);

  load(userId: number): Observable<CartItem[]> {
    this._loading.set(true);
    this._error.set(null);
    const url = `${this.baseUrl}/user/${userId}`;
    return this.http.get<CartItem[]>(url).pipe(
      tap({
        next: (items) => {
          this._items.set(items);
          this._loading.set(false);
        },
        error: (err) => {
          this._error.set(this.extractMessage(err));
          this._loading.set(false);
        },
      }),
    );
  }

  add(userId: number, request: CartAddRequest): Observable<CartItem> {
    const url = `${this.baseUrl}/user/${userId}`;
    return this.http.post<CartItem>(url, request).pipe(
      tap({
        next: (item) => this.upsertItem(item),
        error: (err) => this._error.set(this.extractMessage(err)),
      }),
    );
  }

  updateQuantity(userId: number, productId: number, quantity: number): Observable<CartItem> {
    const url = `${this.baseUrl}/user/${userId}/product/${productId}?quantity=${quantity}`;
    return this.http.put<CartItem>(url, {}).pipe(
      tap({
        next: (item) => this.upsertItem(item),
        error: (err) => this._error.set(this.extractMessage(err)),
      }),
    );
  }

  remove(userId: number, productId: number): Observable<void> {
    const url = `${this.baseUrl}/user/${userId}/product/${productId}`;
    return this.http.delete<void>(url).pipe(
      tap({
        next: () => {
          this._items.update((items) => items.filter((it) => it.productId !== productId));
        },
        error: (err) => this._error.set(this.extractMessage(err)),
      }),
    );
  }

  clear(userId: number): Observable<void> {
    const url = `${this.baseUrl}/user/${userId}`;
    return this.http.delete<void>(url).pipe(
      tap({
        next: () => this._items.set([]),
        error: (err) => this._error.set(this.extractMessage(err)),
      }),
    );
  }

  clearError(): void {
    this._error.set(null);
  }

  private upsertItem(item: CartItem): void {
    this._items.update((items) => {
      const idx = items.findIndex((it) => it.productId === item.productId);
      if (idx >= 0) {
        const copy = [...items];
        copy[idx] = item;
        return copy;
      }
      return [...items, item];
    });
  }

  private extractMessage(err: unknown): string {
    if (err && typeof err === 'object' && 'error' in err) {
      const body = (err as { error: unknown }).error;
      if (typeof body === 'string') return body;
      if (body && typeof body === 'object' && 'message' in body) {
        return String((body as { message: unknown }).message);
      }
    }
    return 'Error al procesar la solicitud del carrito';
  }
}
