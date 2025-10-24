import { Search, X, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import type { CertificadoFilters } from "@/types/certificado.types"

interface CertificadoFiltersComponentProps {
  filters: CertificadoFilters
  onFiltersChange: (filters: CertificadoFilters) => void
}

export function CertificadoFiltersComponent({
  filters,
  onFiltersChange,
}: CertificadoFiltersComponentProps) {
  const handleFilterChange = (key: keyof CertificadoFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value, page: 1 })
  }

  const handleClearFilters = () => {
    const clearedFilters: CertificadoFilters = {
      page: 1,
      limit: filters.limit,
    }
    onFiltersChange(clearedFilters)
  }

  // Contar filtros activos
  const activeFiltersCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'page' || key === 'limit') return false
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
                <Calendar className="h-4 w-4 mr-2" />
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
                onClick={handleClearFilters}
                className="h-8"
              >
                <X className="h-4 w-4 mr-2" />
                Limpiar filtros
              </Button>
            )}
          </div>

          <TabsContent value="busqueda" className="space-y-4 mt-0">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="estudiante">Buscar Estudiante</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="estudiante"
                    placeholder="Nombre o apellido..."
                    value={filters.estudiante || ''}
                    onChange={(e) => handleFilterChange('estudiante', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dni">DNI</Label>
                <Input
                  id="dni"
                  placeholder="12345678"
                  maxLength={8}
                  value={filters.dni || ''}
                  onChange={(e) => handleFilterChange('dni', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="codigovirtual">Código Virtual</Label>
                <Input
                  id="codigovirtual"
                  placeholder="CERT-2024-001"
                  value={filters.codigovirtual || ''}
                  onChange={(e) => handleFilterChange('codigovirtual', e.target.value)}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="filtros" className="space-y-4 mt-0">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="estado">Estado</Label>
                <Select
                  value={filters.estado || 'all'}
                  onValueChange={(value) =>
                    handleFilterChange('estado', value === 'all' ? '' : value)
                  }
                >
                  <SelectTrigger id="estado">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="EMITIDO">Emitido</SelectItem>
                    <SelectItem value="ANULADO">Anulado</SelectItem>
                    <SelectItem value="RECTIFICADO">Rectificado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechadesde">Fecha Desde</Label>
                <Input
                  id="fechadesde"
                  type="date"
                  value={filters.fechadesde || ''}
                  onChange={(e) => handleFilterChange('fechadesde', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechahasta">Fecha Hasta</Label>
                <Input
                  id="fechahasta"
                  type="date"
                  value={filters.fechahasta || ''}
                  onChange={(e) => handleFilterChange('fechahasta', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="anio">Año Lectivo</Label>
                <Input
                  id="anio"
                  type="number"
                  placeholder="2024"
                  min="1985"
                  max="2100"
                  value={filters.anio || ''}
                  onChange={(e) =>
                    handleFilterChange('anio', e.target.value ? parseInt(e.target.value) : undefined)
                  }
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

