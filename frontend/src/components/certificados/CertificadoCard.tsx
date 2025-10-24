import { FileCheck, Eye, Download, Ban, MoreVertical, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Certificado } from "@/types/certificado.types"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface CertificadoCardProps {
  certificado: Certificado
  onView?: (id: string) => void
  onDownload?: (id: string) => void
  onAnular?: (id: string) => void
}

export function CertificadoCard({
  certificado,
  onView,
  onDownload,
  onAnular,
}: CertificadoCardProps) {
  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'EMITIDO':
        return <Badge variant="default">Emitido</Badge>
      case 'ANULADO':
        return <Badge variant="destructive">Anulado</Badge>
      case 'RECTIFICADO':
        return <Badge variant="secondary">Rectificado</Badge>
      default:
        return <Badge variant="outline">{estado}</Badge>
    }
  }

  const formatFecha = (fecha: string) => {
    try {
      return format(new Date(fecha), "d 'de' MMMM, yyyy", { locale: es })
    } catch {
      return fecha
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{certificado.codigovirtual}</h3>
              {certificado.numero && (
                <p className="text-sm text-muted-foreground">N° {certificado.numero}</p>
              )}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onView?.(certificado.id)}>
                <Eye className="mr-2 h-4 w-4" />
                Ver detalles
              </DropdownMenuItem>
              {certificado.urlpdf && (
                <DropdownMenuItem onClick={() => onDownload?.(certificado.id)}>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar PDF
                </DropdownMenuItem>
              )}
              {certificado.estado === 'EMITIDO' && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onAnular?.(certificado.id)}
                    className="text-destructive"
                  >
                    <Ban className="mr-2 h-4 w-4" />
                    Anular
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">
              {certificado.estudiante?.nombrecompleto || 
               `${certificado.estudiante?.nombres} ${certificado.estudiante?.apellidopaterno} ${certificado.estudiante?.apellidomaterno}`}
            </span>
          </div>

          {certificado.estudiante?.dni && (
            <div className="text-sm text-muted-foreground">
              DNI: {certificado.estudiante.dni}
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{formatFecha(certificado.fechaemision)}</span>
          </div>

          {certificado.promediogeneral && (
            <div className="text-sm">
              <span className="text-muted-foreground">Promedio: </span>
              <span className="font-semibold">{certificado.promediogeneral.toFixed(2)}</span>
            </div>
          )}

          {certificado.gradoscompletados && certificado.gradoscompletados.length > 0 && (
            <div className="text-sm">
              <span className="text-muted-foreground">Grados: </span>
              <span className="font-medium">{certificado.gradoscompletados.join(', ')}</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t">
            {getEstadoBadge(certificado.estado)}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onView?.(certificado.id)}
              >
                <Eye className="mr-2 h-4 w-4" />
                Ver
              </Button>
              {certificado.urlpdf && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDownload?.(certificado.id)}
                >
                  <Download className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

