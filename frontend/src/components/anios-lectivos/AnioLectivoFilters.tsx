import { Search, X, Calendar, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface AnioLectivoFiltersProps {
  filters: {
    search?: string
    activo?: string
    anioDesde?: string
    anioHasta?: string
  }
  onFiltersChange: (filters: any) => void
  onClearFilters: () => void
}

export function AnioLectivoFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: AnioLectivoFiltersProps) {
  const handleFilterChange = (key: string, value: any) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  // Contar filtros activos
  const activeFiltersCount = Object.entries(filters).filter(([, value]) => {
    return value !== undefined && value !== '' && value !== null
  }).length

  return (
    <Card>
      <CardContent className="pt-6">
        <Tabs defaultValue="busqueda" className="w-full">
          <div className="flex items-center justify-between mb-4">
            <TabsList>
              <TabsTrigger value="busqueda">
                <Search className="h-4 w-4 mr-2" />
                Búsqueda
              </TabsTrigger>
              <TabsTrigger value="filtros">
                <Filter className="h-4 w-4 mr-2" />
                Filtros Avanzados
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {activeFiltersCount}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>
            
            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="h-8"
              >
                <X className="h-4 w-4 mr-2" />
                Limpiar filtros
              </Button>
            )}
          </div>

          <TabsContent value="busqueda" className="space-y-4 mt-0">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="search">Buscar Año Lectivo</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="Ej: 2024"
                    value={filters.search || ''}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activo">Estado</Label>
                <Select
                  value={filters.activo || 'all'}
                  onValueChange={(value) =>
                    handleFilterChange('activo', value === 'all' ? '' : value)
                  }
                >
                  <SelectTrigger id="activo">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="true">Activos</SelectItem>
                    <SelectItem value="false">Inactivos</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="filtros" className="space-y-4 mt-0">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="anioDesde">Año Desde</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="anioDesde"
                    type="number"
                    placeholder="1985"
                    min="1985"
                    max="2100"
                    value={filters.anioDesde || ''}
                    onChange={(e) => handleFilterChange('anioDesde', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="anioHasta">Año Hasta</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="anioHasta"
                    type="number"
                    placeholder="2024"
                    min="1985"
                    max="2100"
                    value={filters.anioHasta || ''}
                    onChange={(e) => handleFilterChange('anioHasta', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
