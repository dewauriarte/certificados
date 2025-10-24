import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InstitucionForm } from "./InstitucionForm";
import type { ConfiguracionInstitucion, ConfiguracionInstitucionForm } from "@/types/configuracionInstitucion.types";

interface InstitucionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  institucion?: ConfiguracionInstitucion;
  onSubmit: (data: ConfiguracionInstitucionForm) => void;
  isLoading?: boolean;
}

export function InstitucionModal({
  open,
  onOpenChange,
  institucion,
  onSubmit,
  isLoading,
}: InstitucionModalProps) {
  const handleSubmit = (data: ConfiguracionInstitucionForm) => {
    onSubmit(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Configuración de Institución</DialogTitle>
          <DialogDescription>
            Actualiza la información general de la institución educativa
          </DialogDescription>
        </DialogHeader>
        <InstitucionForm
          institucion={institucion}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
}
