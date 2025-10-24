import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { EstudianteFilters } from "@/types/estudiante.types"

interface EstudianteFiltersProps {
  filters: EstudianteFilters
  onFiltersChange: (filters: EstudianteFilters) => void
  onClearFilters: () => void
}

export function EstudianteFiltersComponent({ 
  filters, 
  onFiltersChange,
  onClearFilters 
}: EstudianteFiltersProps) {
  const hasActiveFilters = filters.nombre || filters.dni || filters.estado

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar por nombre o apellidos..."
            value={filters.nombre || ''}
            onChange={(e) => onFiltersChange({ ...filters, nombre: e.target.value, page: 1 })}
            className="pl-10"
          />
        </div>
        <div className="relative w-48">
          <Input
            type="text"
            placeholder="Buscar por DNI"
            value={filters.dni || ''}
            onChange={(e) => onFiltersChange({ ...filters, dni: e.target.value, page: 1 })}
            maxLength={8}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Estado:</span>
        </div>
        <Button
          variant={filters.estado === '' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, estado: '', page: 1 })}
        >
          Todos
        </Button>
        <Button
          variant={filters.estado === 'ACTIVO' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, estado: 'ACTIVO', page: 1 })}
        >
          Activos
        </Button>
        <Button
          variant={filters.estado === 'INACTIVO' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, estado: 'INACTIVO', page: 1 })}
        >
          Inactivos
        </Button>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="ml-auto"
          >
            <X className="h-4 w-4 mr-1" />
            Limpiar filtros
          </Button>
        )}
      </div>

      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Filtros activos:</span>
          {filters.nombre && (
            <Badge variant="secondary" className="gap-1">
              Nombre: {filters.nombre}
              <button
                onClick={() => onFiltersChange({ ...filters, nombre: '', page: 1 })}
                className="ml-1 hover:bg-muted rounded-full"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.dni && (
            <Badge variant="secondary" className="gap-1">
              DNI: {filters.dni}
              <button
                onClick={() => onFiltersChange({ ...filters, dni: '', page: 1 })}
                className="ml-1 hover:bg-muted rounded-full"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.estado && (
            <Badge variant="secondary" className="gap-1">
              Estado: {filters.estado}
              <button
                onClick={() => onFiltersChange({ ...filters, estado: '', page: 1 })}
                className="ml-1 hover:bg-muted rounded-full"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
