import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { EstudianteForm } from "./EstudianteForm"
import type { Estudiante, EstudianteForm as EstudianteFormType } from "@/types/estudiante.types"

interface EstudianteModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  estudiante?: Estudiante
  onSubmit: (data: EstudianteFormType) => void
  isLoading?: boolean
}

export function EstudianteModal({
  open,
  onOpenChange,
  estudiante,
  onSubmit,
  isLoading,
}: EstudianteModalProps) {
  const handleSubmit = (data: EstudianteFormType) => {
    onSubmit(data)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {estudiante ? 'Editar Estudiante' : 'Nuevo Estudiante'}
          </DialogTitle>
          <DialogDescription>
            {estudiante
              ? 'Actualiza la información del estudiante'
              : 'Completa el formulario para registrar un nuevo estudiante'}
          </DialogDescription>
        </DialogHeader>
        <EstudianteForm
          estudiante={estudiante}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  )
}
