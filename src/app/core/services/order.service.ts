import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../config/environment';

export interface OrderDetailDto {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface OrderResponse {
  id: number;
  userId: number;
  userEmail: string;
  total: number;
  status: string;
  createdAt: string;
  details: OrderDetailDto[];
}

export interface CheckoutRequest {
  userId: number;
  status?: string;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/orders`;

  checkout(request: CheckoutRequest): Observable<OrderResponse> {
    const payload = {
      userId: request.userId,
      total: 0,
      status: request.status ?? 'CONFIRMED',
      details: [],
    };
    return this.http.post<OrderResponse>(this.baseUrl, payload);
  }

  findByUser(userId: number): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.baseUrl}/user/${userId}`);
  }

  findById(orderId: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.baseUrl}/${orderId}`);
  }
}
