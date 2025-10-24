import { useState } from "react"
import { Plus, BookOpen } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { AreaCurricularList } from "@/components/areas/AreaCurricularList"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import { AreaCurricularForm } from "@/components/areas/AreaCurricularForm"
import { useAreasCurriculares } from "@/hooks/useAreasCurriculares"
import type { AreaCurricular, AreaCurricularForm as AreaCurricularFormType } from "@/types/areaCurricular.types"

export default function AreasCurricularesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedArea, setSelectedArea] = useState<AreaCurricular | undefined>()
  const [areaToDelete, setAreaToDelete] = useState<string | null>(null)

  const {
    areas,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    create,
    update,
    marcarTransversal,
    toggleActivo,
    delete: deleteArea,
  } = useAreasCurriculares({ ordenar: true })

  const handleCreate = () => {
    setSelectedArea(undefined)
    setIsModalOpen(true)
  }

  const handleEdit = (area: AreaCurricular) => {
    setSelectedArea(area)
    setIsModalOpen(true)
  }

  const handleView = (id: string) => {
    // TODO: Implementar vista detallada
    console.log('Ver detalles del área:', id)
  }

  const handleMarcarTransversal = (id: string, esTransversal: boolean) => {
    marcarTransversal({ id, esTransversal })
  }

  const handleToggleActivo = (id: string) => {
    toggleActivo(id)
  }

  const handleDelete = (id: string) => {
    setAreaToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (areaToDelete) {
      deleteArea(areaToDelete, {
        onSuccess: () => {
          setIsDeleteDialogOpen(false)
          setAreaToDelete(null)
        },
      })
    }
  }

  const handleSubmit = (data: AreaCurricularFormType) => {
    if (selectedArea) {
      update(
        { id: selectedArea.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false)
            setSelectedArea(undefined)
          },
        }
      )
    } else {
      create(data, {
        onSuccess: () => {
          setIsModalOpen(false)
        },
      })
    }
  }

  return (
    <SidebarLayout
      breadcrumbs={[
        { label: "Configuración" },
        { label: "Áreas Curriculares" }
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Áreas Curriculares</h1>
                <p className="text-muted-foreground">
                  Gestiona las áreas curriculares y competencias transversales
                </p>
              </div>
            </div>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Nueva Área
          </Button>
        </div>

        {/* Lista */}
        <AreaCurricularList
          areas={areas}
          isLoading={isLoading}
          onEdit={handleEdit}
          onView={handleView}
          onMarcarTransversal={handleMarcarTransversal}
          onToggleActivo={handleToggleActivo}
          onDelete={handleDelete}
        />

        {/* Modal Crear/Editar */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedArea ? 'Editar Área Curricular' : 'Nueva Área Curricular'}
              </DialogTitle>
              <DialogDescription>
                {selectedArea
                  ? 'Actualiza la información del área curricular'
                  : 'Completa el formulario para registrar una nueva área curricular'}
              </DialogDescription>
            </DialogHeader>
            <AreaCurricularForm
              area={selectedArea}
              onSubmit={handleSubmit}
              onCancel={() => setIsModalOpen(false)}
              isLoading={isCreating || isUpdating}
            />
          </DialogContent>
        </Dialog>

        {/* Dialog Confirmar Eliminación */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Eliminar área curricular?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción eliminará el área curricular del sistema. Asegúrate de que no esté asignada a ningún grado.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete} disabled={isDeleting}>
                {isDeleting ? 'Eliminando...' : 'Eliminar'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </SidebarLayout>
  )
}
