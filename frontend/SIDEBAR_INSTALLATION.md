# Instalación del Sidebar - Sistema de Certificados

## ✅ Instalación Completada

Se ha instalado exitosamente el **sidebar-07** de shadcn/ui adaptado al sistema de certificados.

## 🎯 Componentes Instalados

### Componentes UI Base
- ✅ `sidebar` - Componente principal del sidebar
- ✅ `breadcrumb` - Navegación breadcrumb
- ✅ `collapsible` - Secciones colapsables
- ✅ `dropdown-menu` - Menús desplegables
- ✅ `separator` - Separadores
- ✅ `avatar` - Avatares de usuario
- ✅ `button` - Botones
- ✅ `input` - Campos de entrada
- ✅ `tooltip` - Tooltips
- ✅ `sheet` - Hojas laterales
- ✅ `skeleton` - Loaders skeleton

### Componentes del Sidebar
- ✅ `app-sidebar.tsx` - Sidebar principal con configuración
- ✅ `nav-main.tsx` - Navegación principal con submenús colapsables
- ✅ `nav-projects.tsx` - Sección de accesos rápidos
- ✅ `nav-user.tsx` - Menú de usuario con dropdown
- ✅ `team-switcher.tsx` - Selector de instituciones

### Páginas Creadas
- ✅ `DashboardPage.tsx` - Dashboard con sidebar
- ✅ `CertificatesPage.tsx` - Página de certificados con sidebar

## 📂 Estructura de Archivos

```
frontend/
├── src/
│   ├── components/
│   │   ├── sidebar/
│   │   │   ├── app-sidebar.tsx
│   │   │   ├── nav-main.tsx
│   │   │   ├── nav-projects.tsx
│   │   │   ├── nav-user.tsx
│   │   │   └── team-switcher.tsx
│   │   └── ui/
│   │       ├── sidebar.tsx
│   │       ├── breadcrumb.tsx
│   │       ├── collapsible.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── separator.tsx
│   │       ├── avatar.tsx
│   │       ├── button.tsx
│   │       └── ... (otros componentes)
│   ├── pages/
│   │   ├── DashboardPage.tsx
│   │   └── CertificatesPage.tsx
│   ├── hooks/
│   │   └── use-mobile.ts
│   └── App.tsx (actualizado con rutas)
```

## 🎨 Características del Sidebar

### 1. Colapsable a Íconos
El sidebar se colapsa mostrando solo íconos cuando se minimiza, ahorrando espacio en pantalla.

### 2. Navegación Principal
Incluye las siguientes secciones:
- **Dashboard**: Resumen, Actividad Reciente, Estadísticas
- **Certificados**: Listar, Emitir, Validar, Plantillas
- **Estudiantes**: Lista, Agregar, Importar
- **Usuarios**: Lista, Roles y Permisos, Agregar
- **Reportes**: Certificados Emitidos, Por Institución, Por Período
- **Configuración**: General, Institución, Seguridad, Notificaciones

### 3. Selector de Instituciones
Permite cambiar entre diferentes instituciones desde el header del sidebar.

### 4. Menú de Usuario
Incluye:
- Información del usuario
- Actualizar Plan
- Mi Cuenta
- Facturación
- Notificaciones
- Cerrar Sesión

### 5. Accesos Rápidos
Sección de proyectos con acciones contextuales:
- Ver Proyecto
- Compartir Proyecto
- Eliminar Proyecto

### 6. Responsive
Se adapta automáticamente a dispositivos móviles.

## 🚀 Uso

### Iniciar el Proyecto

```bash
cd frontend
npm run dev
```

### Rutas Disponibles

- `/` - Redirecciona a `/dashboard`
- `/dashboard` - Dashboard principal
- `/certificates` - Lista de certificados
- `/students` - Gestión de estudiantes
- `/users` - Gestión de usuarios
- `/reports` - Reportes
- `/settings` - Configuración

### Cómo Usar el Sidebar en Nuevas Páginas

```tsx
import { AppSidebar } from "@/components/sidebar/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function MiPagina() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="/dashboard">
                    Sistema de Certificados
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Mi Página</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {/* Tu contenido aquí */}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## 🎨 Personalización

### Cambiar los Menús

Edita `frontend/src/components/sidebar/app-sidebar.tsx` y modifica el objeto `data`:

```tsx
const data = {
  navMain: [
    {
      title: "Mi Sección",
      url: "/mi-seccion",
      icon: MiIcono,
      items: [
        {
          title: "Subsección",
          url: "/mi-seccion/sub",
        },
      ],
    },
  ],
}
```

### Cambiar Instituciones

Modifica el array `teams` en `app-sidebar.tsx`:

```tsx
const data = {
  teams: [
    {
      name: "Mi Institución",
      logo: MiLogo,
      plan: "Plan",
    },
  ],
}
```

### Cambiar Usuario

Modifica el objeto `user` en `app-sidebar.tsx`:

```tsx
const data = {
  user: {
    name: "Nombre Usuario",
    email: "email@ejemplo.com",
    avatar: "/ruta/avatar.jpg",
  },
}
```

## 🔧 Integración con Backend

Para integrar con tu backend:

1. Crea un hook para obtener datos del usuario:
```tsx
// src/hooks/useAuth.ts
export const useAuth = () => {
  // Lógica para obtener usuario autenticado
}
```

2. Usa el hook en `app-sidebar.tsx`:
```tsx
const { user } = useAuth()
```

3. Lo mismo para instituciones y permisos.

## 📱 Mobile

El sidebar se convierte automáticamente en una hoja lateral (sheet) en dispositivos móviles.

## 🎯 Próximos Pasos

1. Integrar con sistema de autenticación
2. Conectar con API del backend
3. Implementar permisos por rol
4. Agregar más páginas según necesites
5. Personalizar colores y estilos según tu marca

## 📚 Referencias

- [shadcn/ui Sidebar](https://ui.shadcn.com/docs/components/sidebar)
- [shadcn/ui Blocks - Sidebar](https://ui.shadcn.com/blocks/sidebar)
- Bloque instalado: **sidebar-07** (A sidebar that collapses to icons)

## ✅ Checklist de Funcionalidades

- [x] Sidebar colapsable a íconos
- [x] Navegación principal con submenús
- [x] Selector de instituciones
- [x] Menú de usuario con dropdown
- [x] Accesos rápidos (proyectos)
- [x] Breadcrumb de navegación
- [x] Responsive (móvil y desktop)
- [x] Tooltips en modo colapsado
- [x] Transiciones suaves
- [x] Integración con React Router
- [x] Páginas de ejemplo (Dashboard, Certificados)
- [x] Adaptado al contexto de certificados

## 🎉 ¡Todo Listo!

Tu sidebar está completamente instalado y funcional. Ejecuta `npm run dev` en la carpeta `frontend` para ver el resultado.

