import { Calendar, CalendarCheck, CalendarX, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { AnioLectivo } from "@/types/anioLectivo.types"

interface AnioLectivoCardProps {
  anioLectivo: AnioLectivo
  onEdit?: (anio: AnioLectivo) => void
  onView?: (id: string) => void
  onActivar?: (id: string) => void
  onDesactivar?: (id: string) => void
  onDelete?: (id: string) => void
}

export function AnioLectivoCard({
  anioLectivo,
  onEdit,
  onView,
  onActivar,
  onDesactivar,
  onDelete,
}: AnioLectivoCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[role="button"]')) {
      return
    }
    if (onView) {
      onView(anioLectivo.id)
    }
  }

  return (
    <Card
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleCardClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
              anioLectivo.activo ? 'bg-primary/10' : 'bg-muted'
            }`}>
              <Calendar className={`h-6 w-6 ${
                anioLectivo.activo ? 'text-primary' : 'text-muted-foreground'
              }`} />
            </div>
            <div>
              <h3 className="font-semibold text-2xl">{anioLectivo.anio}</h3>
              <p className="text-sm text-muted-foreground">Año Lectivo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={anioLectivo.activo ? 'default' : 'secondary'}>
              {anioLectivo.activo ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onView && (
                  <DropdownMenuItem onClick={() => onView(anioLectivo.id)}>
                    Ver detalles
                  </DropdownMenuItem>
                )}
                {onEdit && (
                  <DropdownMenuItem onClick={() => onEdit(anioLectivo)}>
                    Editar
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                {anioLectivo.activo && onDesactivar && (
                  <DropdownMenuItem onClick={() => onDesactivar(anioLectivo.id)}>
                    <CalendarX className="h-4 w-4 mr-2" />
                    Desactivar
                  </DropdownMenuItem>
                )}
                {!anioLectivo.activo && onActivar && (
                  <DropdownMenuItem onClick={() => onActivar(anioLectivo.id)}>
                    <CalendarCheck className="h-4 w-4 mr-2" />
                    Activar
                  </DropdownMenuItem>
                )}
                {onDelete && !anioLectivo.activo && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => onDelete(anioLectivo.id)}
                      className="text-destructive"
                    >
                      Eliminar
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid gap-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Inicio:</span>
            <span className="font-medium">{formatDate(anioLectivo.fechainicio)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Fin:</span>
            <span className="font-medium">{formatDate(anioLectivo.fechafin)}</span>
          </div>
        </div>
        {anioLectivo.observaciones && (
          <p className="text-xs text-muted-foreground pt-2 line-clamp-2">
            {anioLectivo.observaciones}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
