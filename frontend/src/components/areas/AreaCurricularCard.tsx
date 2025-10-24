import { BookOpen, MoreVertical, Star } from "lucide-react"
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
import type { AreaCurricular } from "@/types/areaCurricular.types"

interface AreaCurricularCardProps {
  area: AreaCurricular
  onEdit?: (area: AreaCurricular) => void
  onView?: (id: string) => void
  onMarcarTransversal?: (id: string, esTransversal: boolean) => void
  onToggleActivo?: (id: string) => void
  onDelete?: (id: string) => void
}

export function AreaCurricularCard({
  area,
  onEdit,
  onView,
  onMarcarTransversal,
  onToggleActivo,
  onDelete,
}: AreaCurricularCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[role="button"]')) {
      return
    }
    if (onView) {
      onView(area.id)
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
              area.activo ? 'bg-primary/10' : 'bg-muted'
            }`}>
              <BookOpen className={`h-6 w-6 ${
                area.activo ? 'text-primary' : 'text-muted-foreground'
              }`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{area.nombre}</h3>
                {area.escompetenciatransversal && (
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground uppercase">{area.codigo}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={area.activo ? 'default' : 'secondary'}>
              {area.activo ? 'ACTIVO' : 'INACTIVO'}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onView && (
                  <DropdownMenuItem onClick={() => onView(area.id)}>
                    Ver detalles
                  </DropdownMenuItem>
                )}
                {onEdit && (
                  <DropdownMenuItem onClick={() => onEdit(area)}>
                    Editar
                  </DropdownMenuItem>
                )}
                {onMarcarTransversal && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => onMarcarTransversal(area.id, !area.escompetenciatransversal)}
                    >
                      <Star className="h-4 w-4 mr-2" />
                      {area.escompetenciatransversal ? 'Desmarcar' : 'Marcar'} como transversal
                    </DropdownMenuItem>
                  </>
                )}
                {onToggleActivo && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onToggleActivo(area.id)}>
                      {area.activo ? 'Desactivar' : 'Activar'}
                    </DropdownMenuItem>
                  </>
                )}
                {onDelete && !area.activo && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => onDelete(area.id)}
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
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Orden:</span>
          <span className="font-medium">{area.orden}</span>
        </div>
        {area.escompetenciatransversal && (
          <div className="pt-2">
            <Badge variant="outline" className="text-xs">
              <Star className="h-3 w-3 mr-1 text-yellow-500 fill-yellow-500" />
              Competencia Transversal
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
