import { useState } from "react"
import { Plus, Calendar } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { AnioLectivosList } from "@/components/anios-lectivos/AnioLectivosList"
import { AnioLectivoFilters } from "@/components/anios-lectivos/AnioLectivoFilters"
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
import { AnioLectivoForm } from "@/components/anios-lectivos/AnioLectivoForm"
import { useAniosLectivos } from "@/hooks/useAniosLectivos"
import type { AnioLectivo, AnioLectivoForm as AnioLectivoFormType } from "@/types/anioLectivo.types"

export default function AniosLectivosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedAnio, setSelectedAnio] = useState<AnioLectivo | undefined>()
  const [anioToDelete, setAnioToDelete] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    search: '',
    activo: '',
    anioDesde: '',
    anioHasta: '',
  })

  const {
    aniosLectivos,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    create,
    update,
    activar,
    desactivar,
    delete: deleteAnio,
  } = useAniosLectivos({ orden: 'desc' })

  const handleCreate = () => {
    setSelectedAnio(undefined)
    setIsModalOpen(true)
  }

  const handleEdit = (anio: AnioLectivo) => {
    setSelectedAnio(anio)
    setIsModalOpen(true)
  }

  const handleView = (id: string) => {
    // TODO: Implementar vista detallada
    console.log('Ver detalles del año:', id)
  }

  const handleActivar = (id: string) => {
    activar(id)
  }

  const handleDesactivar = (id: string) => {
    desactivar(id)
  }

  const handleDelete = (id: string) => {
    setAnioToDelete(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (anioToDelete) {
      deleteAnio(anioToDelete, {
        onSuccess: () => {
          setIsDeleteDialogOpen(false)
          setAnioToDelete(null)
        },
      })
    }
  }

  const handleSubmit = (data: AnioLectivoFormType) => {
    if (selectedAnio) {
      update(
        { id: selectedAnio.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false)
            setSelectedAnio(undefined)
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

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    setFilters({
      search: '',
      activo: '',
      anioDesde: '',
      anioHasta: '',
    })
  }

  // Filtrar años lectivos según los filtros aplicados
  const filteredAniosLectivos = aniosLectivos.filter((anio) => {
    if (filters.search && !anio.anio.toString().includes(filters.search)) {
      return false
    }
    if (filters.activo && anio.activo.toString() !== filters.activo) {
      return false
    }
    if (filters.anioDesde && anio.anio < parseInt(filters.anioDesde)) {
      return false
    }
    if (filters.anioHasta && anio.anio > parseInt(filters.anioHasta)) {
      return false
    }
    return true
  })

  return (
    <SidebarLayout
      breadcrumbs={[
        { label: "Configuración" },
        { label: "Años Lectivos" }
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Años Lectivos</h1>
                <p className="text-muted-foreground">
                  Gestiona los años lectivos de la institución (1985-2013)
                </p>
              </div>
            </div>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Año Lectivo
          </Button>
        </div>

        {/* Filtros */}
        <AnioLectivoFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
        />

        {/* Lista */}
        <AnioLectivosList
          aniosLectivos={filteredAniosLectivos}
          isLoading={isLoading}
          onEdit={handleEdit}
          onView={handleView}
          onActivar={handleActivar}
          onDesactivar={handleDesactivar}
          onDelete={handleDelete}
        />

        {/* Modal Crear/Editar */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedAnio ? 'Editar Año Lectivo' : 'Nuevo Año Lectivo'}
              </DialogTitle>
              <DialogDescription>
                {selectedAnio
                  ? 'Actualiza la información del año lectivo'
                  : 'Completa el formulario para registrar un nuevo año lectivo'}
              </DialogDescription>
            </DialogHeader>
            <AnioLectivoForm
              anioLectivo={selectedAnio}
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
              <AlertDialogTitle>¿Eliminar año lectivo?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción eliminará el año lectivo del sistema. Esta acción no se puede deshacer.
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
