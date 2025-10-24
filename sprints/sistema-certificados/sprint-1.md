# Sprint 1: Setup e Inicialización

## Backend

### Instalación y Configuración
- [x] Crear carpeta `certificados/backend`
- [x] Inicializar npm: `npm init -y`
- [x] Instalar dependencias principales
  - [x] express, cors, helmet
  - [x] typescript, ts-node, @types/node, @types/express
  - [x] nodemon, dotenv
- [x] Configurar TypeScript (`tsconfig.json`)
- [x] Configurar nodemon (`nodemon.json`)
- [x] Crear `.env` y `.env.example`

### Estructura de Carpetas
- [x] Crear estructura completa:
```
backend/
├── src/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── types/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
├── prisma/
├── uploads/
├── logs/
├── .env
├── package.json
└── tsconfig.json
```

### Configuración Base
- [x] Crear `src/app.ts` (Express app)
- [x] Crear `src/server.ts` (servidor HTTP)
- [x] Configurar middleware básicos (cors, helmet, express.json)
- [x] Crear ruta de health check `/health`
- [x] Configurar puerto 4000
- [x] Script `dev`: `nodemon`
- [x] Script `build`: `tsc`
- [x] Probar servidor corriendo

---

## Frontend

### Instalación y Configuración
- [x] Crear proyecto: `npm create vite@latest frontend -- --template react-ts`
- [x] Instalar dependencias UI
  - [x] tailwindcss, postcss, autoprefixer
  - [x] shadcn/ui: `npx shadcn-ui@latest init`
  - [x] lucide-react
- [x] Instalar dependencias routing/state
  - [x] react-router-dom
  - [x] @tanstack/react-query
  - [x] zustand
- [x] Instalar dependencias forms
  - [x] react-hook-form
  - [x] zod, @hookform/resolvers
- [x] Instalar axios, date-fns

### Configuración
- [x] Configurar Tailwind CSS
- [x] Configurar shadcn/ui
- [x] Configurar alias de rutas en `vite.config.ts`
- [x] Crear `.env` y `.env.example`
- [x] Configurar puerto 5173

### Estructura de Carpetas
- [x] Crear estructura:
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   └── layout/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── store/
│   ├── types/
│   ├── utils/
│   ├── lib/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── .env
└── vite.config.ts
```

### Setup Inicial
- [x] Crear layout base (Header, Sidebar, Footer)
- [x] Crear página Home temporal
- [x] Configurar React Router
- [ ] Configurar TanStack Query client
- [ ] Crear axios instance
- [x] Probar app corriendo

---

## Testing

### Backend
- [ ] Instalar jest, supertest, @types/jest, @types/supertest
- [ ] Configurar Jest (`jest.config.js`)
- [ ] Crear test de health check
- [ ] Script `test`: `jest`

### Frontend
- [ ] Instalar vitest, @testing-library/react
- [ ] Configurar Vitest
- [ ] Crear test básico de App
- [ ] Script `test`: `vitest`

---

## Componentes UI Implementados
- [x] shadcn/ui instalado y configurado (estilo New York, color Neutral)
- [x] Componentes instalados:
  - [x] Button
  - [ ] Card (CardHeader, CardTitle, CardDescription, CardContent)
  - [x] Badge
  - [x] Avatar (AvatarFallback)
  - [x] DropdownMenu
  - [x] Separator
- [x] Header mejorado con Avatar, notificaciones y menú de usuario
- [x] Sidebar mejorado con botones de shadcn/ui, badges y mejor layout
- [x] Home Dashboard con Cards de estadísticas y estado del sistema
- [x] Iconos lucide-react integrados en toda la UI

---

## Verificación Final
- [x] Backend corre en puerto 4000
- [x] Frontend corre en puerto 5173
- [x] Health check responde correctamente
- [x] Hot reload funciona en ambos
- [x] shadcn/ui configurado y componentes funcionando
- [x] UI moderna con componentes reutilizables
- [ ] Tests pasan
