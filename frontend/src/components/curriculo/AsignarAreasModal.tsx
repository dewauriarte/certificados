import { useState, useEffect } from "react"
import { X, Plus, Star } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { AreaCurricular } from "@/types/areaCurricular.types"
import type { AsignarAreasRequest } from "@/types/curriculoGrado.types"

interface AsignarAreasModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  gradoId: string
  gradoNombre: string
  anioLectivoId: string
  anioLectivo: number
  areasDisponibles: AreaCurricular[]
  areasAsignadas?: string[]
  onSubmit: (data: AsignarAreasRequest) => void
  isLoading?: boolean
}

interface AreaSeleccionada {
  area_id: string
  orden: number
}

export function AsignarAreasModal({
  open,
  onOpenChange,
  gradoId,
  gradoNombre,
  anioLectivoId,
  anioLectivo,
  areasDisponibles,
  areasAsignadas = [],
  onSubmit,
  isLoading,
}: AsignarAreasModalProps) {
  const [areasSeleccionadas, setAreasSeleccionadas] = useState<AreaSeleccionada[]>([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (open) {
      // Resetear al abrir
      setAreasSeleccionadas([])
      setSearchTerm('')
    }
  }, [open])

  const areasFiltradas = areasDisponibles.filter(area =>
    !areasAsignadas.includes(area.id) &&
    (area.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
     area.codigo.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const handleToggleArea = (areaId: string) => {
    setAreasSeleccionadas(prev => {
      const existe = prev.find(a => a.area_id === areaId)
      if (existe) {
        return prev.filter(a => a.area_id !== areaId)
      } else {
        const maxOrden = prev.length > 0 ? Math.max(...prev.map(a => a.orden)) : 0
        return [...prev, { area_id: areaId, orden: maxOrden + 1 }]
      }
    })
  }

  const handleChangeOrden = (areaId: string, nuevoOrden: number) => {
    setAreasSeleccionadas(prev =>
      prev.map(a => a.area_id === areaId ? { ...a, orden: nuevoOrden } : a)
    )
  }

  const handleRemoveArea = (areaId: string) => {
    setAreasSeleccionadas(prev => prev.filter(a => a.area_id !== areaId))
  }

  const handleSubmit = () => {
    if (areasSeleccionadas.length === 0) {
      return
    }

    const data: AsignarAreasRequest = {
      grado_id: gradoId,
      aniolectivo_id: anioLectivoId,
      areas: areasSeleccionadas,
    }

    onSubmit(data)
  }

  const getAreaById = (areaId: string) => {
    return areasDisponibles.find(a => a.id === areaId)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Asignar Áreas Curriculares</DialogTitle>
          <DialogDescription>
            {gradoNombre} - Año Lectivo {anioLectivo}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 flex-1 overflow-hidden">
          {/* Panel izquierdo: Áreas disponibles */}
          <div className="flex flex-col gap-4">
            <div>
              <Label htmlFor="search">Buscar áreas</Label>
              <Input
                id="search"
                placeholder="Buscar por nombre o código..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <ScrollArea className="flex-1 border rounded-md p-4">
              {areasFiltradas.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  {searchTerm ? 'No se encontraron áreas' : 'No hay áreas disponibles'}
                </p>
              ) : (
                <div className="space-y-2">
                  {areasFiltradas.map((area) => {
                    const seleccionada = areasSeleccionadas.some(a => a.area_id === area.id)
                    return (
                      <div
                        key={area.id}
                        className={`flex items-center gap-3 p-3 rounded-md border cursor-pointer hover:bg-accent ${
                          seleccionada ? 'bg-accent border-primary' : ''
                        }`}
                        onClick={() => handleToggleArea(area.id)}
                      >
                        <Checkbox
                          checked={seleccionada}
                          onCheckedChange={() => handleToggleArea(area.id)}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{area.nombre}</span>
                            {area.escompetenciatransversal && (
                              <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <code className="text-xs bg-muted px-2 py-1 rounded">
                              {area.codigo}
                            </code>
                            {area.escompetenciatransversal && (
                              <Badge variant="secondary" className="text-xs">
                                Transversal
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </ScrollArea>
          </div>

          {/* Panel derecho: Áreas seleccionadas */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Label>Áreas seleccionadas ({areasSeleccionadas.length})</Label>
              {areasSeleccionadas.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAreasSeleccionadas([])}
                >
                  Limpiar todo
                </Button>
              )}
            </div>
            <ScrollArea className="flex-1 border rounded-md p-4">
              {areasSeleccionadas.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Plus className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground">
                    Selecciona áreas del panel izquierdo
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {areasSeleccionadas
                    .sort((a, b) => a.orden - b.orden)
                    .map((item) => {
                      const area = getAreaById(item.area_id)
                      if (!area) return null
                      return (
                        <div
                          key={item.area_id}
                          className="flex items-center gap-3 p-3 rounded-md border bg-card"
                        >
                          <div className="w-20">
                            <Input
                              type="number"
                              min={1}
                              value={item.orden}
                              onChange={(e) => handleChangeOrden(item.area_id, parseInt(e.target.value) || 1)}
                              className="h-8"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">{area.nombre}</span>
                              {area.escompetenciatransversal && (
                                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                              )}
                            </div>
                            <code className="text-xs text-muted-foreground">{area.codigo}</code>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveArea(item.area_id)}
                            className="h-8 w-8 p-0"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )
                    })}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>

        {/* Footer con botones */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isLoading || areasSeleccionadas.length === 0}
          >
            {isLoading ? 'Asignando...' : `Asignar ${areasSeleccionadas.length} área${areasSeleccionadas.length !== 1 ? 's' : ''}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
