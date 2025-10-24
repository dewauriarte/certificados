# Sprint 1: Setup e Inicialización

## Backend

### Instalación y Configuración
- [ ] Crear carpeta `modulo-ocr/backend`
- [ ] Inicializar npm: `npm init -y`
- [ ] Instalar dependencias principales
  - [ ] express, cors, helmet
  - [ ] typescript, ts-node, @types/node, @types/express
  - [ ] nodemon, dotenv
- [ ] Configurar TypeScript (`tsconfig.json`)
- [ ] Configurar nodemon (`nodemon.json`)
- [ ] Crear `.env` y `.env.example`
- [ ] Crear `.gitignore`

### Estructura de Carpetas
- [ ] Crear estructura:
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
├── temp/
├── exports/
├── logs/
├── .env
└── package.json
```

### Configuración Base
- [ ] Crear `src/app.ts`
- [ ] Crear `src/server.ts`
- [ ] Configurar middleware (cors, helmet, express.json)
- [ ] Health check `/health`
- [ ] Configurar puerto 4001
- [ ] Scripts: `dev`, `build`

---

## Frontend

### Instalación
- [ ] Crear: `npm create vite@latest frontend -- --template react-ts`
- [ ] Instalar dependencias UI
  - [ ] tailwindcss, postcss, autoprefixer
  - [ ] shadcn/ui: `npx shadcn-ui@latest init`
  - [ ] lucide-react
- [ ] Instalar dependencias routing/state
  - [ ] react-router-dom
  - [ ] @tanstack/react-query, @tanstack/react-table
  - [ ] zustand
- [ ] Instalar dependencias forms
  - [ ] react-hook-form, zod
- [ ] Instalar: axios, date-fns, react-hot-toast

### Configuración
- [ ] Configurar Tailwind
- [ ] Configurar shadcn/ui
- [ ] Configurar alias en `vite.config.ts`
- [ ] Crear `.env` (puerto 5174)

### Estructura
- [ ] Crear estructura:
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── actas/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── store/
│   ├── types/
│   ├── utils/
│   └── main.tsx
└── vite.config.ts
```

### Setup Inicial
- [ ] Crear layout básico
- [ ] Configurar React Router
- [ ] Configurar TanStack Query
- [ ] Crear axios instance
- [ ] Página home temporal

---

## Testing

### Backend
- [ ] Instalar: jest, supertest
- [ ] Configurar Jest
- [ ] Test health check

### Frontend
- [ ] Instalar: vitest, @testing-library/react
- [ ] Configurar Vitest
- [ ] Test básico

---

## Verificación
- [ ] Backend corre en 4001
- [ ] Frontend corre en 5174
- [ ] Health check funciona
- [ ] Hot reload funciona
- [ ] Tests pasan
