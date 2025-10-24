# 🛠️ Comandos Útiles - Frontend

## 🚀 Desarrollo

### Iniciar el servidor de desarrollo
```bash
npm run dev
```

### Compilar para producción
```bash
npm run build
```

### Preview de producción
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## 📦 Agregar Más Componentes de shadcn/ui

### Componentes Comunes

```bash
# Tablas
npx shadcn@latest add table --yes

# Diálogos/Modales
npx shadcn@latest add dialog --yes

# Formularios
npx shadcn@latest add form --yes
npx shadcn@latest add label --yes
npx shadcn@latest add select --yes
npx shadcn@latest add textarea --yes
npx shadcn@latest add checkbox --yes
npx shadcn@latest add radio-group --yes
npx shadcn@latest add switch --yes

# Tarjetas
npx shadcn@latest add card --yes

# Badges y Tags
npx shadcn@latest add badge --yes

# Alertas
npx shadcn@latest add alert --yes
npx shadcn@latest add alert-dialog --yes

# Calendario y Fecha
npx shadcn@latest add calendar --yes
npx shadcn@latest add date-picker --yes

# Popover y Context Menu
npx shadcn@latest add popover --yes
npx shadcn@latest add context-menu --yes

# Tabs
npx shadcn@latest add tabs --yes

# Toast (Notificaciones)
npx shadcn@latest add toast --yes
npx shadcn@latest add sonner --yes

# Progress
npx shadcn@latest add progress --yes

# Scroll Area
npx shadcn@latest add scroll-area --yes

# Accordion
npx shadcn@latest add accordion --yes

# Comandos (Command Palette)
npx shadcn@latest add command --yes

# Data Table
npx shadcn@latest add data-table --yes
```

## 🎨 Agregar Bloques de shadcn

```bash
# Sidebar con diferentes variantes
npx shadcn@latest add sidebar-01 --yes  # Simple sidebar
npx shadcn@latest add sidebar-02 --yes  # Collapsible sections
npx shadcn@latest add sidebar-03 --yes  # Submenus
npx shadcn@latest add sidebar-04 --yes  # Floating sidebar

# Login/Auth
npx shadcn@latest add login-01 --yes
npx shadcn@latest add login-02 --yes
npx shadcn@latest add signup-01 --yes

# Dashboard
npx shadcn@latest add dashboard-01 --yes
npx shadcn@latest add dashboard-02 --yes
```

## 📊 Ver Componentes Disponibles

```bash
# Ver todos los componentes
npx shadcn@latest view @shadcn

# Buscar componente específico
npx shadcn@latest search "button"
```

## 🔍 Comandos de Diagnóstico

### Ver configuración de shadcn
```bash
cat components.json
```

### Verificar estructura de carpetas
```bash
tree src/components -L 2
```

### Ver versión de dependencias
```bash
npm list react react-dom
npm list @radix-ui/react-*
```

## 🧹 Limpieza

### Limpiar node_modules y reinstalar
```bash
rm -rf node_modules package-lock.json
npm install
```

### Limpiar caché de Vite
```bash
rm -rf node_modules/.vite
```

## 🔧 TypeScript

### Verificar tipos
```bash
npx tsc --noEmit
```

### Generar declaraciones de tipos
```bash
npx tsc --declaration
```

## 📱 Pruebas de Responsive

### Abrir en diferentes dispositivos (desde Vite)
El servidor de desarrollo Vite muestra:
```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.X:5173/
```

Usa la URL de Network para probar en tu teléfono o tablet en la misma red.

## 🎨 Tailwind

### Ver configuración de Tailwind
```bash
cat tailwind.config.js
```

### Generar Tailwind CSS standalone (si es necesario)
```bash
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

## 📦 Gestión de Paquetes

### Ver paquetes desactualizados
```bash
npm outdated
```

### Actualizar paquetes
```bash
npm update
```

### Actualizar todos los paquetes (cuidado!)
```bash
npx npm-check-updates -u
npm install
```

## 🐛 Debug

### Modo verbose de Vite
```bash
npm run dev -- --debug
```

### Ver logs detallados
```bash
npm run dev -- --logLevel=info
```

## 🔒 Seguridad

### Auditar vulnerabilidades
```bash
npm audit
```

### Arreglar vulnerabilidades automáticamente
```bash
npm audit fix
```

## 📝 Alias Útiles (opcional)

Agrega estos a tu `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "type-check": "tsc --noEmit",
    "format": "prettier --write \"src/**/*.{ts,tsx,js,jsx,json,css,md}\"",
    "clean": "rm -rf dist node_modules/.vite",
    "reinstall": "rm -rf node_modules package-lock.json && npm install"
  }
}
```

## 🌐 Variables de Entorno

### Desarrollo
Crea `.env.development`:
```env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Sistema de Certificados
```

### Producción
Crea `.env.production`:
```env
VITE_API_URL=https://api.midominio.com
VITE_APP_NAME=Sistema de Certificados
```

### Usar en el código
```tsx
const apiUrl = import.meta.env.VITE_API_URL
```

## 📚 Recursos Adicionales

- [Vite Docs](https://vitejs.dev/)
- [React Router Docs](https://reactrouter.com/)
- [shadcn/ui Docs](https://ui.shadcn.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [TypeScript Docs](https://www.typescriptlang.org/)

## 🎯 Flujo de Trabajo Recomendado

1. **Desarrollo**:
   ```bash
   npm run dev
   ```

2. **Verificar tipos** (en otra terminal):
   ```bash
   npx tsc --noEmit --watch
   ```

3. **Antes de commit**:
   ```bash
   npm run lint
   npm run type-check
   npm run build  # Para asegurarte de que compila
   ```

## 🔥 Comandos Rápidos PowerShell (Windows)

```powershell
# Navegar al proyecto
cd c:\certificados\frontend

# Iniciar desarrollo
npm run dev

# Abrir en VS Code
code .

# Ver archivos
ls src\components\sidebar

# Buscar texto en archivos
Select-String -Path "src\**\*.tsx" -Pattern "SidebarLayout"
```

## ✅ Checklist Antes de Producción

- [ ] `npm run build` sin errores
- [ ] `npm run lint` sin errores
- [ ] `npm run type-check` sin errores
- [ ] Pruebas en móvil y desktop
- [ ] Variables de entorno configuradas
- [ ] Optimización de imágenes
- [ ] Lazy loading implementado
- [ ] SEO básico configurado

¡Estos comandos te ayudarán en tu flujo de trabajo diario! 🚀


