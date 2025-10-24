import { useState } from "react"
import { Plus, GraduationCap } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { GradosList } from "@/components/grados/GradosList"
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
import { GradoForm } from "@/components/grados/GradoForm"
import { useGrados } from "@/hooks/useGrados"
import type { Grado, GradoWithNivel, GradoForm as GradoFormType } from "@/types/grado.types"

export default function GradosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedGrado, setSelectedGrado] = useState<Grado | GradoWithNivel | undefined>()
  const [gradoToDelete, setGradoToDelete] = useState<string | null>(null)

  const {
    grados,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    create,
    update,
    toggleActivo,
    delete: deleteGrado,
  } = useGrados({ includeNivel: true })

  // TODO: Cargar niveles educativos para el formulario
  const niveles: any[] = []

  const handleCreate = () => {
    setSelectedGrado(undefined)
    setIsModalOpen(true)
  }

  const handleEdit = (grado: Grado | GradoWithNivel) => {
    setSelectedGrado(grado)
    setIsModalOpen(true)
  }

  const handleView = (id: string) => {
    // TODO: Implementar vista detallada
    console.log('Ver detalles del grado:', id)
  }

  const handleToggleActivo = (id: string) => {
    toggleActivo(id)
  }

  const handleDelete = (id: string) => {
    setGradoToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (gradoToDelete) {
      deleteGrado(gradoToDelete, {
        onSuccess: () => {
          setIsDeleteDialogOpen(false)
          setGradoToDelete(null)
        },
      })
    }
  }

  const handleSubmit = (data: GradoFormType) => {
    if (selectedGrado) {
      update(
        { id: selectedGrado.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false)
            setSelectedGrado(undefined)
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
        { label: "Grados" }
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Grados</h1>
                <p className="text-muted-foreground">
                  Gestiona los grados académicos de la institución
                </p>
              </div>
            </div>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Grado
          </Button>
        </div>

        {/* Lista */}
        <GradosList
          grados={grados}
          isLoading={isLoading}
          onEdit={handleEdit}
          onView={handleView}
          onToggleActivo={handleToggleActivo}
          onDelete={handleDelete}
        />

        {/* Modal Crear/Editar */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedGrado ? 'Editar Grado' : 'Nuevo Grado'}
              </DialogTitle>
              <DialogDescription>
                {selectedGrado
                  ? 'Actualiza la información del grado'
                  : 'Completa el formulario para registrar un nuevo grado'}
              </DialogDescription>
            </DialogHeader>
            <GradoForm
              grado={selectedGrado}
              niveles={niveles}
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
              <AlertDialogTitle>¿Eliminar grado?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción eliminará el grado del sistema. Asegúrate de que no tenga áreas asignadas.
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
