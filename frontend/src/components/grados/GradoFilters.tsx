import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface GradoFiltersProps {
  filters: {
    search?: string
    nivelId?: string
    activo?: string
  }
  onFiltersChange: (filters: any) => void
  onClearFilters: () => void
  niveles?: Array<{ id: string; nombre: string }>
}

export function GradoFilters({
  filters,
  onFiltersChange,
  onClearFilters,
  niveles = [],
}: GradoFiltersProps) {
  const hasActiveFilters = filters.search || filters.nivelId || filters.activo

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar grado..."
            value={filters.search || ''}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="pl-10"
          />
        </div>
        {niveles.length > 0 && (
          <div className="w-48">
            <select
              value={filters.nivelId || ''}
              onChange={(e) => onFiltersChange({ ...filters, nivelId: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">Todos los niveles</option>
              {niveles.map((nivel) => (
                <option key={nivel.id} value={nivel.id}>
                  {nivel.nombre}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Estado:</span>
        </div>
        <Button
          variant={!filters.activo ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, activo: '' })}
        >
          Todos
        </Button>
        <Button
          variant={filters.activo === 'true' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, activo: 'true' })}
        >
          Activos
        </Button>
        <Button
          variant={filters.activo === 'false' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, activo: 'false' })}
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
          {filters.search && (
            <Badge variant="secondary" className="gap-1">
              Búsqueda: {filters.search}
              <button
                onClick={() => onFiltersChange({ ...filters, search: '' })}
                className="ml-1 hover:bg-muted rounded-full"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.nivelId && (
            <Badge variant="secondary" className="gap-1">
              Nivel: {niveles.find(n => n.id === filters.nivelId)?.nombre || 'Seleccionado'}
              <button
                onClick={() => onFiltersChange({ ...filters, nivelId: '' })}
                className="ml-1 hover:bg-muted rounded-full"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.activo && (
            <Badge variant="secondary" className="gap-1">
              Estado: {filters.activo === 'true' ? 'Activos' : 'Inactivos'}
              <button
                onClick={() => onFiltersChange({ ...filters, activo: '' })}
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
