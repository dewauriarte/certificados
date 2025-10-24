# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Certificate Management System** for educational institutions in Peru, consisting of three main components:

1. **Backend API** (Express + TypeScript) - Port 4000
2. **Frontend Web App** (React 19 + Vite + TypeScript) - Port 5173
3. **OCR Module** (Gemini AI for digitizing physical grade records) - Port 4001 (planned)

The system manages student certificates, grades, enrollments, payments, and administrative workflows for schools.

## Repository Structure

```
certificados/
├── backend/          # Express API (main system)
├── frontend/         # React SPA
├── bd/              # PostgreSQL database schema & migrations
└── sprints/         # Project planning & sprint documentation
    ├── modulo-ocr/         # OCR module sprints
    └── sistema-certificados/ # Main system sprints
```

## Development Commands

### Backend (Express API)

```bash
cd backend

# Development with hot reload
npm run dev

# Build TypeScript
npm run build

# Production
npm run start
```

**Environment**: Backend requires `.env` file with `PORT=4000` and `DATABASE_URL`

### Frontend (React + Vite)

```bash
cd frontend

# Development server (port 5173)
npm run dev

# Build for production
npm run build

# Lint
npm run lint

# Preview production build
npm run preview
```

### Database (PostgreSQL)

```bash
cd bd

# Option 1: Run consolidated script
psql -U postgres -d certificados_db -f EJECUTAR_TODO.sql

# Option 2: Run individual scripts in order
psql -U postgres -d certificados_db -f 01_schema_optimizado.sql
psql -U postgres -d certificados_db -f 02_certificados_usuarios.sql
psql -U postgres -d certificados_db -f 03_foreign_keys.sql
psql -U postgres -d certificados_db -f 04_indices.sql
psql -U postgres -d certificados_db -f 05_triggers_funciones.sql

# Seed data (optional)
psql -U postgres -d certificados_db -f seeds_bd.sql
```

## Architecture

### Backend Architecture

**Current State**: Minimal Express setup with:
- `src/app.ts` - Express app configuration with CORS, Helmet, basic routes
- `src/server.ts` - Server initialization with error handling
- Empty directories ready for expansion: `config/`, `controllers/`, `middleware/`, `repositories/`, `routes/`, `services/`, `types/`, `utils/`

**Planned Structure** (from sprint documentation):
- Repository pattern for data access
- Service layer for business logic
- Controller layer for HTTP handling
- Middleware for auth, validation, error handling
- Prisma ORM for database (not yet configured)

### Frontend Architecture

**Current State**: Basic Vite + React 19 setup with:
- Path alias: `@/` → `src/`
- Vite dev server on `0.0.0.0:5173` (allows LAN access)
- Empty directories: `pages/`, `services/`, `store/`, `types/`, `utils/`, `styles/`

**Tech Stack**:
- UI: shadcn/ui + Radix UI + Tailwind CSS
- Forms: react-hook-form + zod validation
- Data fetching: TanStack Query + axios
- State: zustand
- Routing: react-router-dom
- Icons: lucide-react

### Database Architecture

**35 tables** organized in modules:

1. **Institutional Config** (`ConfiguracionInstitucion`, `NivelEducativo`)
2. **Students** (`Estudiante`, `Matricula`, `AnioLectivo`, `Grado`, `Seccion`)
3. **Academic** (`AreaCurricular`, `CurriculoGrado`, `Periodo`, `Nota`, `Subsanacion`)
4. **Certificates** (`Certificado`, `CertificadoDetalle`, `CertificadoNota`, `Verificacion`)
5. **OCR Module** (`ActaFisica` - for Gemini AI processing)
6. **Requests** (`TipoSolicitud`, `Solicitud`, `SolicitudHistorial`)
7. **Payments** (`Pago`, `MetodoPago`, `PagoDetalle`, `PasarelaPago`, `WebhookPago`, etc.)
8. **Users** (`Usuario`, `Rol`, `UsuarioRol`, `Permiso`, `RolPermiso`, `Sesion`)
9. **Audit** (`Auditoria`, `Parametro`)

**Key Features**:
- Multi-institution support with automatic `institucion_id` injection
- 130+ indexes for performance
- 20+ triggers for automation (auto-codes, validations, history tracking)
- UUID primary keys
- Timestamped records with `TIMESTAMPTZ`

## Database Key Concepts

### Multi-Institution Architecture

The system is designed to support multiple independent schools, but only ONE institution can be active at a time:

- Function `obtener_institucion_sesion()` returns the active institution UUID
- All tables have `institucion_id` field (except `ConfiguracionInstitucion`)
- Triggers automatically inject `institucion_id` on INSERT
- Data isolation between institutions via indexes and constraints

### Auto-Generated Codes

Triggers generate these automatically:
- Enrollment code: `2025-00001`
- Request number: `EXP-2025-000001`
- Payment order: `ORD-202501-00001`

### Important Validations

- Student gender: `'M'` (male) or `'H'` (female)
- Grades configurable 1-10 (not hardcoded to 5)
- Payment amount validation (sum of `PagoDetalle` must equal `Pago.monto`)
- Automatic user lockout after 5 failed login attempts

## OCR Module (Planned)

**Purpose**: Use Gemini AI to digitize physical grade records (actas) from PDF scans

**Tech Stack**:
- Backend: pdfjs-dist, canvas, sharp (image preprocessing)
- AI: Gemini 2.5 Pro with few-shot learning
- Frontend: TanStack Table (editable), react-dropzone, exceljs export

**Workflow**:
1. Upload PDF scan
2. Extract pages & optimize images (binarization, deskewing, denoising)
3. Gemini AI extracts structured data to JSON
4. Manual review/correction in editable table
5. Export to Excel or import to main database

See `sprints/modulo-ocr/README.md` for 10-sprint development plan.

## Important Notes

### Backend
- TypeScript compiled to `dist/`
- Nodemon watches `src/` for auto-reload
- Health check: `GET /health`
- No Prisma schema exists yet (needs `npx prisma db pull` after DB setup)

### Frontend
- Component imports use `@/` alias (Vite configured)
- Server runs on `0.0.0.0` to allow network access
- No routing configured yet (single page app currently)

### Database
- Run `bd/EJECUTAR_TODO.sql` for complete schema setup
- PostgreSQL 13+ required
- Extensions needed: `uuid-ossp`, `pg_trgm`
- See `bd/README.md` for detailed migration instructions and troubleshooting

### Sprint Documentation
- 24 sprint files exist in `sprints/` directory
- Main system and OCR module tracked separately
- Each sprint has detailed tasks and acceptance criteria
