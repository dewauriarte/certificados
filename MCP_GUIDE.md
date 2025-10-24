# 🚀 Guía de MCPs Instalados

## MCPs Configurados en tu Proyecto

### 1. **shadcn** ✨
**Uso:** Componentes UI para React
- Agrega componentes de shadcn/ui directamente
- Ejemplo: "Agrega el componente Button de shadcn"
- Mantiene consistencia con tu stack actual (Radix UI + Tailwind)

### 2. **browsermcp** 🌐 (Chrome/Puppeteer)
**Uso:** Automatización de navegador web
- Scraping web
- Testing automatizado
- Capturas de pantalla
- Ejemplo: "Abre Chrome y ve a esta URL"
- Útil para: OCR de certificados, testing E2E

### 3. **filesystem** 📁
**Uso:** Operaciones avanzadas de archivos
- Lectura/escritura masiva de archivos
- Búsqueda de archivos
- Operaciones batch
- Ya configurado para: `c:\certificados`

### 4. **postgres** 🗄️
**Uso:** Interacción directa con PostgreSQL
- Consultas a la base de datos
- Gestión de esquemas
- Migrations
- **IMPORTANTE:** Ajusta la URL de conexión en `.mcp.json` con tus credenciales

### 5. **fetch** 🌍
**Uso:** Peticiones HTTP
- APIs externas
- Webhooks
- Descarga de recursos
- Testing de endpoints

### 6. **git** 🔀
**Uso:** Operaciones Git
- Commits, branches, merges
- Historial y diffs
- Gestión de repositorio
- Ya configurado para: `c:\certificados`

---

## 🔧 Configuración Necesaria

### PostgreSQL MCP
Edita la línea 29 en `.mcp.json` con tu conexión real:
```json
"postgresql://usuario:password@localhost:5432/certificados_db"
```

### Otros MCPs Recomendados (Opcionales)

#### **@modelcontextprotocol/server-slack**
Para notificaciones de certificados emitidos

#### **@modelcontextprotocol/server-github**
Para integración con GitHub (issues, PRs)

#### **@modelcontextprotocol/server-aws-kb**
Si usas AWS para storage de certificados

---

## 📝 Cómo Usar los MCPs

1. **Reinicia Windsurf** después de modificar `.mcp.json`
2. Los MCPs se cargan automáticamente
3. Simplemente pide lo que necesitas:
   - "Usando filesystem, lee todos los archivos SQL en bd/"
   - "Con browsermcp, abre la aplicación y haz una captura"
   - "Usa postgres para crear la tabla de usuarios"

---

## ⚡ Ventajas para tu Proyecto

- **shadcn:** Componentes UI consistentes
- **browsermcp:** Testing del sistema de certificados
- **postgres:** Gestión directa de BD sin salir del IDE
- **filesystem:** Procesar múltiples certificados
- **git:** Control de versiones fluido
- **fetch:** Integración con APIs externas (ej: validación de identidad)
