# Estructura del Proyecto Frontend - UniShop

## 📁 Organización de Carpetas

```
src/app/
├── core/                    # Lógica central de la aplicación
│   ├── models/             # Interfaces y tipos de datos
│   │   ├── user.model.ts
│   │   ├── product.model.ts
│   │   ├── order.model.ts
│   │   └── index.ts
│   ├── services/           # Servicios HTTP y lógica de negocio
│   └── index.ts
│
├── shared/                 # Componentes y utilidades compartidas
│   ├── components/         # Componentes reutilizables
│   └── index.ts
│
├── layout/                 # Componentes de diseño principal
│   ├── header/            # Encabezado de navegación
│   ├── sidebar/           # Barra lateral de navegación
│   ├── footer/            # Pie de página
│   ├── main-layout/       # Layout principal que contiene los anteriores
│   └── index.ts
│
├── features/              # Módulos de características (lazy loading ready)
│   ├── home/             # Página de inicio
│   ├── auth/             # Autenticación (login, registro)
│   ├── products/         # Catálogo de productos
│   ├── cart/             # Carrito de compras
│   └── admin/            # Panel de administración
│
├── app.ts               # Componente raíz
├── app.routes.ts        # Configuración de rutas
└── app.css              # Estilos globales
```

## 🛣️ Rutas Configuradas

| Ruta | Componente | Descripción |
|------|-----------|------------|
| `/` | `HomePageComponent` | Página de inicio |
| `/login` | `LoginPageComponent` | Inicio de sesión |
| `/register` | `RegisterPageComponent` | Registro de usuario |
| `/products` | `ProductsPageComponent` | Catálogo de productos |
| `/cart` | `CartPageComponent` | Carrito de compras |
| `/admin` | `AdminDashboardPageComponent` | Panel administrativo |

## 🎨 Componentes Creados

### Layout Components
- **HeaderComponent**: Barra de navegación superior con links
- **SidebarComponent**: Menú lateral de navegación
- **FooterComponent**: Pie de página
- **MainLayoutComponent**: Contenedor que integra header, sidebar, footer y router-outlet

### Feature Pages
- **HomePageComponent**: Página de bienvenida con características
- **LoginPageComponent**: Formulario de login
- **RegisterPageComponent**: Formulario de registro
- **ProductsPageComponent**: Galería de productos
- **CartPageComponent**: Resumen del carrito
- **AdminDashboardPageComponent**: Dashboard administrativo

## 🔧 Características Implementadas

✅ Estructura escalable y modular  
✅ Angular standalone components  
✅ OnPush change detection en todos los componentes  
✅ Bootstrap 5.3.8 para estilos  
✅ Routing principal configurado  
✅ Modelos TypeScript definidos  
✅ Organización por capas (core, shared, features, layout)  
✅ Índices para exportaciones limpias  

## 🚀 Próximos Pasos

1. **Crear Servicios HTTP** - En `core/services/`:
   - `auth.service.ts` - Autenticación
   - `product.service.ts` - Productos
   - `cart.service.ts` - Carrito
   - `order.service.ts` - Órdenes

2. **Integración con Spring Boot**:
   - Configurar ambiente API
   - Conectar servicios HTTP
   - Manejar autenticación con tokens

3. **Componentes Compartidos** - En `shared/components/`:
   - Validadores de formularios
   - Componentes de UI reutilizables

4. **Guards y Interceptores**:
   - Auth guard para proteger rutas
   - HTTP interceptor para tokens

5. **Estado con Signals** (si se requiere):
   - Cart state management
   - User state management

## 📝 Notas Importantes

- **Sin lógica backend**: Todo está preparado para conectar con Spring Boot después
- **Sin autenticación real**: Los formularios son cascarones listos para conectar
- **Bootstrap activo**: Todos los estilos usan Bootstrap 5
- **TypeScript strict**: Tipos definidos para mayor seguridad
- **Standalone**: Usando la nueva arquitectura de Angular sin NgModules

## 🛠️ Comandos Útiles

```bash
# Iniciar desarrollo
npm start

# Compilar para producción
npm run build

# Ejecutar tests
npm test

# Ver en el navegador
# http://localhost:4200
```

---
**Estado**: Cascarón profesional listo para desarrollo  
**Versión Angular**: 21  
**Bootstrap**: 5.3.8
