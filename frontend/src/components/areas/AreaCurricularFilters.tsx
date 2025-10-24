import { Search, Filter, X, Star } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface AreaCurricularFiltersProps {
  filters: {
    search?: string
    transversal?: string
    activo?: string
  }
  onFiltersChange: (filters: any) => void
  onClearFilters: () => void
}

export function AreaCurricularFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: AreaCurricularFiltersProps) {
  const hasActiveFilters = filters.search || filters.transversal || filters.activo

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar área curricular..."
            value={filters.search || ''}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Tipo:</span>
        </div>
        <Button
          variant={!filters.transversal ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, transversal: '' })}
        >
          Todas
        </Button>
        <Button
          variant={filters.transversal === 'false' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, transversal: 'false' })}
        >
          Regulares
        </Button>
        <Button
          variant={filters.transversal === 'true' ? 'default' : 'outline'}
          size="sm"
          onClick={() => onFiltersChange({ ...filters, transversal: 'true' })}
        >
          <Star className="h-3 w-3 mr-1" />
          Transversales
        </Button>

        <div className="flex items-center gap-2 ml-4">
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
          {filters.transversal && (
            <Badge variant="secondary" className="gap-1">
              {filters.transversal === 'true' ? '⭐ Transversales' : 'Regulares'}
              <button
                onClick={() => onFiltersChange({ ...filters, transversal: '' })}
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
