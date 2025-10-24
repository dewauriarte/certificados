import { useState, useEffect } from "react"
import { BookOpen, Calendar, GraduationCap } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Label } from "@/components/ui/label"
import { CurriculoGradoTable } from "@/components/curriculo/CurriculoGradoTable"
import { AsignarAreasModal } from "@/components/curriculo/AsignarAreasModal"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useAniosLectivos } from "@/hooks/useAniosLectivos"
import { useGrados } from "@/hooks/useGrados"
import { useAreasCurriculares } from "@/hooks/useAreasCurriculares"

export default function CurriculoPage() {
  const [selectedAnioId, setSelectedAnioId] = useState<string>('')
  const [selectedGradoId, setSelectedGradoId] = useState<string>('')
  const [isAsignarModalOpen, setIsAsignarModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [asignacionToDelete, setAsignacionToDelete] = useState<string | null>(null)

  const { aniosLectivos, isLoading: loadingAnios } = useAniosLectivos({ orden: 'desc' })
  const { grados, isLoading: loadingGrados } = useGrados({ includeNivel: true })
  const { areas } = useAreasCurricularesActivas()

  // TODO: Implementar hooks para currículo
  const curriculo: any[] = []
  const areasAsignadas: string[] = []

  // Seleccionar automáticamente el año activo
  useEffect(() => {
    if (aniosLectivos.length > 0 && !selectedAnioId) {
      const anioActivo = aniosLectivos.find(a => a.activo)
      if (anioActivo) {
        setSelectedAnioId(anioActivo.id)
      } else {
        setSelectedAnioId(aniosLectivos[0].id)
      }
    }
  }, [aniosLectivos, selectedAnioId])

  const selectedAnio = aniosLectivos.find(a => a.id === selectedAnioId)
  const selectedGrado = grados.find(g => g.id === selectedGradoId)

  const handleAsignarAreas = () => {
    if (!selectedGradoId || !selectedAnioId) {
      return
    }
    setIsAsignarModalOpen(true)
  }

  const handleSubmitAsignacion = (data: any) => {
    // TODO: Implementar asignación de áreas
    console.log('Asignar áreas:', data)
    setIsAsignarModalOpen(false)
  }

  const handleEliminarArea = (id: string) => {
    setAsignacionToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (asignacionToDelete) {
      // TODO: Implementar eliminación
      console.log('Eliminar asignación:', asignacionToDelete)
      setIsDeleteDialogOpen(false)
      setAsignacionToDelete(null)
    }
  }

  return (
    <SidebarLayout
      breadcrumbs={[
        { label: "Configuración" },
        { label: "Currículo" }
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Currículo por Grado</h1>
                <p className="text-muted-foreground">
                  Asigna áreas curriculares a cada grado por año lectivo
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Selectores */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
          {/* Selector de Año Lectivo */}
          <div className="space-y-2">
            <Label htmlFor="anio">
              <Calendar className="h-4 w-4 inline mr-2" />
              Año Lectivo
            </Label>
            <select
              id="anio"
              value={selectedAnioId}
              onChange={(e) => setSelectedAnioId(e.target.value)}
              disabled={loadingAnios}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Seleccione un año lectivo</option>
              {aniosLectivos.map((anio) => (
                <option key={anio.id} value={anio.id}>
                  {anio.anio} {anio.activo && '(Activo)'}
                </option>
              ))}
            </select>
          </div>

          {/* Selector de Grado */}
          <div className="space-y-2">
            <Label htmlFor="grado">
              <GraduationCap className="h-4 w-4 inline mr-2" />
              Grado
            </Label>
            <select
              id="grado"
              value={selectedGradoId}
              onChange={(e) => setSelectedGradoId(e.target.value)}
              disabled={loadingGrados}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Seleccione un grado</option>
              {grados.map((grado) => (
                <option key={grado.id} value={grado.id}>
                  {grado.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabla de Currículo */}
        {selectedGradoId && selectedAnioId ? (
          <CurriculoGradoTable
            curriculo={curriculo}
            gradoNombre={selectedGrado?.nombre}
            anioLectivo={selectedAnio?.anio}
            isLoading={false}
            onAsignarAreas={handleAsignarAreas}
            onEliminarArea={handleEliminarArea}
            canEdit={true}
          />
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-lg">
            <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Selecciona un año y grado</h3>
            <p className="text-muted-foreground text-sm max-w-md">
              Para ver y gestionar el currículo, primero selecciona un año lectivo y un grado de los selectores anteriores.
            </p>
          </div>
        )}

        {/* Modal Asignar Áreas */}
        {selectedGradoId && selectedAnioId && selectedGrado && selectedAnio && (
          <AsignarAreasModal
            open={isAsignarModalOpen}
            onOpenChange={setIsAsignarModalOpen}
            gradoId={selectedGradoId}
            gradoNombre={selectedGrado.nombre}
            anioLectivoId={selectedAnioId}
            anioLectivo={selectedAnio.anio}
            areasDisponibles={areas}
            areasAsignadas={areasAsignadas}
            onSubmit={handleSubmitAsignacion}
            isLoading={false}
          />
        )}

        {/* Dialog Confirmar Eliminación */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Eliminar área del currículo?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción eliminará el área curricular de este grado. Esta acción no se puede deshacer.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete}>
                Eliminar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </SidebarLayout>
  )
}

// Hook temporal para áreas activas
function useAreasCurricularesActivas() {
  const { areas, isLoading } = useAreasCurriculares({ ordenar: true })
  const areasActivas = areas.filter(a => a.activo)
  return { areas: areasActivas, isLoading }
}
