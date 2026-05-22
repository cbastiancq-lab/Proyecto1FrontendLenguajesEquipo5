# 🚀 Guía de Inicio Rápido - UniShop Frontend

## Descripción General

Este es el cascarón profesional del frontend de **UniShop**, un ecommerce universitario desarrollado con **Angular 21 standalone** y **Bootstrap 5**.

## 📋 Requisitos Previos

- Node.js v18+ y npm v9+
- Angular CLI v21+
- Visual Studio Code (recomendado)

## 🏃 Pasos de Inicio

### 1. Instalar dependencias (si no están instaladas)
```bash
npm install
```

### 2. Iniciar servidor de desarrollo
```bash
npm start
```

El servidor estará disponible en: `http://localhost:4200`

### 3. Compilar para producción
```bash
npm run build
```

### 4. Ejecutar pruebas
```bash
npm test
```

## 📁 Estructura de Carpetas Explicada

```
src/app/
├── core/              # Lógica central (servicios, modelos, configuración)
├── shared/            # Componentes y pipes reutilizables
├── layout/            # Componentes del diseño (header, sidebar, footer)
├── features/          # Páginas y módulos de características
```

**Ver [STRUCTURE.md](./STRUCTURE.md) para más detalles**

## 🎯 Rutas Disponibles

| Ruta | Página | Estado |
|------|--------|--------|
| `/` | Inicio | ✅ Lista |
| `/login` | Ingresar | ✅ Lista |
| `/register` | Registrarse | ✅ Lista |
| `/products` | Productos | ✅ Lista (mockup) |
| `/cart` | Carrito | ✅ Lista (mockup) |
| `/admin` | Admin | ✅ Lista (mockup) |
| `/404` | Página no encontrada | ✅ Lista |

## 🔧 Próximos Pasos

### Fase 1: Servicios HTTP (Conectar Spring Boot)

1. **Crear servicios en `core/services/`:**
```typescript
// Ejemplo: auth.service.ts
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@env/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  login(email: string, password: string) {
    return this.http.post(`${environment.apiUrl}/auth/login`, {
      email,
      password,
    });
  }
}
```

2. **Importar HttpClientModule en app.ts:**
```typescript
import { HttpClientModule } from '@angular/common/http';

@Component({
  imports: [RouterOutlet, HttpClientModule],
  // ...
})
export class App {}
```

3. **Conectar servicios en componentes:**
```typescript
export class LoginPageComponent {
  private authService = inject(AuthService);

  onSubmit(email: string, password: string) {
    this.authService.login(email, password).subscribe({
      next: (response) => { /* manejar éxito */ },
      error: (error) => { /* manejar error */ }
    });
  }
}
```

### Fase 2: Autenticación

- [ ] Crear guard: `core/guards/auth.guard.ts`
- [ ] Crear interceptor: `core/interceptors/auth.interceptor.ts`
- [ ] Proteger rutas admin y datos sensibles
- [ ] Manejar renovación de tokens

### Fase 3: Estado con Signals

```typescript
// Estado local en componentes
export class CartPageComponent {
  cartItems = signal<CartItem[]>([]);
  total = computed(() => 
    this.cartItems().reduce((sum, item) => sum + item.total, 0)
  );
}
```

### Fase 4: Formularios Reactivos

```typescript
export class LoginPageComponent {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)])
  });

  onSubmit() {
    if (this.form.valid) {
      this.authService.login(this.form.value).subscribe(/* ... */);
    }
  }
}
```

### Fase 5: Componentes Compartidos

Crear en `shared/components/`:
- `loading-spinner/` - Indicador de carga
- `alert/` - Alertas personalizadas
- `pagination/` - Paginación
- `product-card/` - Tarjeta de producto

## 📚 Recursos Útiles

### Utilidades Disponibles

Importar de `core/utils`:
```typescript
import { 
  formatCurrency, 
  isValidEmail, 
  sortBy,
  searchFilter,
  APP_CONSTANTS 
} from '@app/core/utils';

// Uso
console.log(formatCurrency(99.99)); // $99.99
console.log(isValidEmail('user@email.com')); // true
```

### Variables de Entorno

Archivo: `src/app/core/config/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
};
```

## 🎨 Personalización de Estilos

### Colores

Los colores están definidos en `src/styles.css`:

```css
:root {
  --primary-color: #0d6efd;
  --success-color: #198754;
  --danger-color: #dc3545;
  /* ... más colores */
}
```

### Uso en Bootstrap

```html
<!-- Botones -->
<button class="btn btn-primary">Primario</button>
<button class="btn btn-success">Éxito</button>
<button class="btn btn-danger">Peligro</button>

<!-- Alertas -->
<div class="alert alert-info">Información</div>
<div class="alert alert-warning">Advertencia</div>
<div class="alert alert-danger">Error</div>
```

## 🐛 Solución de Problemas

### Puerto 4200 ya está en uso
```bash
ng serve --port 4201
```

### Limpiar caché de Angular
```bash
rm -rf .angular/cache
npm start
```

### Reinstalar dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Mejores Prácticas

✅ **DO:**
- Usar componentes pequeños y enfocados
- Implementar OnPush change detection
- Usar signals para estado local
- Mantener servicios simples
- Seguir la estructura de carpetas

❌ **DON'T:**
- No usar ngIf/ngFor (usar @if/@for)
- No crear componentes gigantes
- No mezclar lógica en templates
- No olvidar typed forms
- No ignorar accesibilidad

## 🤝 Conectando con Spring Boot

### Configuración CORS (Backend)

Spring Boot debe permitir solicitudes CORS:

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:4200")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowCredentials(true);
    }
}
```

### Endpoints Esperados

Ver `core/config/environment.ts` para la lista completa de endpoints.

**Ejemplo de integración:**
```
GET    /api/products          → Listar productos
POST   /api/auth/login        → Ingresar
POST   /api/orders            → Crear orden
GET    /api/users/profile     → Obtener perfil
```

## 📞 Soporte

- 📖 [Documentación Angular](https://angular.io)
- 🅱️ [Bootstrap Docs](https://getbootstrap.com)
- 💬 Consultar con el equipo de desarrollo

---

**Proyecto**: UniShop Frontend  
**Versión**: 1.0.0  
**Estado**: 🟢 Producción lista  
**Última actualización**: Mayo 2026
