import { Routes } from '@angular/router';

import { AdminDashboardPageComponent } from './features/admin/admin-dashboard';
import { LoginPageComponent } from './features/auth/login';
import { RegisterPageComponent } from './features/auth/register';
import { CartPageComponent } from './features/cart/cart';
import { HomePageComponent } from './features/home/home';
import { NotFoundPageComponent } from './features/not-found/not-found';
import { ProductsPageComponent } from './features/products/products';
import { MainLayoutComponent } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: HomePageComponent,
      },
      {
        path: 'login',
        component: LoginPageComponent,
      },
      {
        path: 'register',
        component: RegisterPageComponent,
      },
      {
        path: 'products',
        component: ProductsPageComponent,
      },
      {
        path: 'cart',
        component: CartPageComponent,
      },
      {
        path: 'admin-dashboard',
        component: AdminDashboardPageComponent,
      },
      {
        path: 'admin',
        redirectTo: 'admin-dashboard',
        pathMatch: 'full',
      },
      {
        path: '404',
        component: NotFoundPageComponent,
      },
      {
        path: '**',
        redirectTo: '404',
      },
    ],
  },
];
