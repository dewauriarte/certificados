import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Plus } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { EstudiantesList } from "@/components/estudiantes/EstudiantesList"
import { EstudianteFiltersComponent } from "@/components/estudiantes/EstudianteFilters"
import { EstudianteModal } from "@/components/estudiantes/EstudianteModal"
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
import { useEstudiantes } from "@/hooks/useEstudiantes"
import type { Estudiante, EstudianteFilters, EstudianteForm } from "@/types/estudiante.types"

export default function EstudiantesPage() {
  const navigate = useNavigate()

  const [filters, setFilters] = useState<EstudianteFilters>({
    nombre: '',
    dni: '',
    estado: '',
    page: 1,
    limit: 12,
  })

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEstadoDialogOpen, setIsEstadoDialogOpen] = useState(false)
  const [selectedEstudiante, setSelectedEstudiante] = useState<Estudiante | undefined>()
  const [estadoChange, setEstadoChange] = useState<{
    id: string
    estado: 'ACTIVO' | 'INACTIVO'
  } | null>(null)

  const {
    estudiantes,
    pagination,
    isLoading,
    isCreating,
    isUpdating,
    create,
    update,
    changeEstado,
  } = useEstudiantes(filters)

  const handleCreate = () => {
    setSelectedEstudiante(undefined)
    setIsModalOpen(true)
  }

  const handleEdit = (estudiante: Estudiante) => {
    setSelectedEstudiante(estudiante)
    setIsModalOpen(true)
  }

  const handleView = (id: string) => {
    navigate(`/estudiantes/${id}`)
  }

  const handleChangeEstado = (id: string, estado: 'ACTIVO' | 'INACTIVO') => {
    setEstadoChange({ id, estado })
    setIsEstadoDialogOpen(true)
  }

  const confirmChangeEstado = () => {
    if (estadoChange) {
      changeEstado(estadoChange)
      setIsEstadoDialogOpen(false)
      setEstadoChange(null)
    }
  }

  const handleSubmit = (data: EstudianteForm) => {
    if (selectedEstudiante) {
      update(
        { id: selectedEstudiante.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false)
            setSelectedEstudiante(undefined)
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

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  const handleClearFilters = () => {
    setFilters({
      nombre: '',
      dni: '',
      estado: '',
      page: 1,
      limit: 12,
    })
  }

  return (
    <SidebarLayout
      breadcrumbs={[
        { label: "Estudiantes" }
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Estudiantes</h1>
            <p className="text-muted-foreground">
              Gestiona los estudiantes de la institución
            </p>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Estudiante
          </Button>
        </div>

        {/* Filtros */}
        <EstudianteFiltersComponent
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Lista */}
        <EstudiantesList
          estudiantes={estudiantes}
          isLoading={isLoading}
          pagination={pagination}
          onPageChange={handlePageChange}
          onEdit={handleEdit}
          onView={handleView}
          onChangeEstado={handleChangeEstado}
        />

        {/* Modal Editar/Crear */}
        <EstudianteModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          estudiante={selectedEstudiante}
          onSubmit={handleSubmit}
          isLoading={isCreating || isUpdating}
        />

        {/* Dialog Confirmar Cambio de Estado */}
        <AlertDialog open={isEstadoDialogOpen} onOpenChange={setIsEstadoDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {estadoChange?.estado === 'INACTIVO'
                  ? '¿Desactivar estudiante?'
                  : '¿Activar estudiante?'}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {estadoChange?.estado === 'INACTIVO'
                  ? 'Esta acción desactivará al estudiante. Podrás reactivarlo más tarde desde la opción de filtros.'
                  : 'Esta acción activará al estudiante y podrá ser utilizado normalmente en el sistema.'}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={confirmChangeEstado}>
                {estadoChange?.estado === 'INACTIVO' ? 'Desactivar' : 'Activar'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </SidebarLayout>
  )
}
