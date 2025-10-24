import { User, Calendar, Mail, Phone, MapPin, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Estudiante } from "@/types/estudiante.types"

interface EstudianteCardProps {
  estudiante: Estudiante
  onEdit?: (estudiante: Estudiante) => void
  onView?: (id: string) => void
  onChangeEstado?: (id: string, estado: 'ACTIVO' | 'INACTIVO') => void
}

export function EstudianteCard({
  estudiante,
  onEdit,
  onView,
  onChangeEstado
}: EstudianteCardProps) {
  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date()
    const nacimiento = new Date(fechaNacimiento)
    let edad = hoy.getFullYear() - nacimiento.getFullYear()
    const mes = hoy.getMonth() - nacimiento.getMonth()
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--
    }
    return edad
  }

  const handleCardClick = (e: React.MouseEvent) => {
    // No abrir detalles si se hizo click en el menú desplegable
    if ((e.target as HTMLElement).closest('[role="button"]')) {
      return
    }
    if (onView) {
      onView(estudiante.id)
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
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{estudiante.nombrecompleto}</h3>
              <p className="text-sm text-muted-foreground">DNI: {estudiante.dni}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={estudiante.estado === 'ACTIVO' ? 'default' : 'secondary'}>
              {estudiante.estado}
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onView && (
                  <DropdownMenuItem onClick={() => onView(estudiante.id)}>
                    Ver detalles
                  </DropdownMenuItem>
                )}
                {onEdit && (
                  <DropdownMenuItem onClick={() => onEdit(estudiante)}>
                    Editar
                  </DropdownMenuItem>
                )}
                {onChangeEstado && (
                  <DropdownMenuItem
                    onClick={() => onChangeEstado(
                      estudiante.id,
                      estudiante.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO'
                    )}
                  >
                    {estudiante.estado === 'ACTIVO' ? 'Desactivar' : 'Activar'}
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">
              {calcularEdad(estudiante.fechanacimiento)} años
            </span>
          </div>
          {estudiante.sexo && (
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {estudiante.sexo === 'M' ? 'Masculino' : estudiante.sexo === 'F' ? 'Femenino' : estudiante.sexo}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
