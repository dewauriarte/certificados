import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-6">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Columna 1 - Información */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Sistema de Certificados</h3>
            <p className="text-sm text-muted-foreground">
              Gestión integral de certificados educativos para instituciones en Perú
            </p>
          </div>

          {/* Columna 2 - Enlaces */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/certificates" className="hover:text-foreground transition-colors">
                  Certificados
                </a>
              </li>
              <li>
                <a href="/students" className="hover:text-foreground transition-colors">
                  Estudiantes
                </a>
              </li>
              <li>
                <a href="/reports" className="hover:text-foreground transition-colors">
                  Reportes
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3 - Soporte */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Soporte</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/help" className="hover:text-foreground transition-colors">
                  Centro de Ayuda
                </a>
              </li>
              <li>
                <a href="/docs" className="hover:text-foreground transition-colors">
                  Documentación
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-foreground transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Sistema de Certificados. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-foreground transition-colors">
              Privacidad
            </a>
            <a href="/terms" className="hover:text-foreground transition-colors">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
