import { GraduationCap, MoreVertical } from "lucide-react"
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
import type { Grado, GradoWithNivel } from "@/types/grado.types"

interface GradoCardProps {
  grado: Grado | GradoWithNivel
  onEdit?: (grado: Grado | GradoWithNivel) => void
  onView?: (id: string) => void
  onToggleActivo?: (id: string) => void
  onDelete?: (id: string) => void
}

export function GradoCard({
  grado,
  onEdit,
  onView,
  onToggleActivo,
  onDelete,
}: GradoCardProps) {
  const gradoWithNivel = grado as GradoWithNivel
  const nivelNombre = gradoWithNivel.niveleducativo?.nombre || 'Sin nivel'

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[role="button"]')) {
      return
    }
    if (onView) {
      onView(grado.id)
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
              grado.activo ? 'bg-primary/10' : 'bg-muted'
            }`}>
              <GraduationCap className={`h-6 w-6 ${
                grado.activo ? 'text-primary' : 'text-muted-foreground'
              }`} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{grado.nombre}</h3>
              <p className="text-sm text-muted-foreground">{nivelNombre}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={grado.activo ? 'default' : 'secondary'}>
              {grado.activo ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onView && (
                  <DropdownMenuItem onClick={() => onView(grado.id)}>
                    Ver detalles
                  </DropdownMenuItem>
                )}
                {onEdit && (
                  <DropdownMenuItem onClick={() => onEdit(grado)}>
                    Editar
                  </DropdownMenuItem>
                )}
                {onToggleActivo && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onToggleActivo(grado.id)}>
                      {grado.activo ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>
                  </>
                )}
                {onDelete && !grado.activo && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => onDelete(grado.id)}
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
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Número:</span>
            <span className="font-medium">{grado.numero}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Orden:</span>
            <span className="font-medium">{grado.orden}</span>
          </div>
        </div>
        {grado.nombrecorto && (
          <div className="pt-2">
            <span className="text-xs text-muted-foreground">Nombre corto: </span>
            <span className="text-sm font-medium">{grado.nombrecorto}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
