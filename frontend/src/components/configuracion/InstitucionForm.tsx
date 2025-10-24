import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ConfiguracionInstitucion, ConfiguracionInstitucionForm } from "@/types/configuracionInstitucion.types";

const institucionSchema = z.object({
  nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres").max(255),
  ugel: z.string().min(1, "La UGEL es requerida").max(100),
  distrito: z.string().min(1, "El distrito es requerido").max(100),
  provincia: z.string().max(100).optional().nullable(),
  departamento: z.string().max(100).optional().nullable(),
  direccion: z.string().optional().nullable(),
  telefono: z.string().max(20).optional().nullable(),
  email: z.string().email("Email inválido").max(100).optional().nullable().or(z.literal("")),
  nombredirector: z.string().max(255).optional().nullable(),
  cargodirector: z.string().max(100).optional().nullable(),
  textolegal: z.string().optional().nullable(),
});

type InstitucionFormData = z.infer<typeof institucionSchema>;

interface InstitucionFormProps {
  institucion?: ConfiguracionInstitucion;
  onSubmit: (data: ConfiguracionInstitucionForm) => void;
  onCancel?: () => void;
  isLoading?: boolean;
}

export function InstitucionForm({ institucion, onSubmit, onCancel, isLoading }: InstitucionFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InstitucionFormData>({
    resolver: zodResolver(institucionSchema),
    defaultValues: institucion
      ? {
          nombre: institucion.nombre || "",
          ugel: institucion.ugel || "",
          distrito: institucion.distrito || "",
          provincia: institucion.provincia || "",
          departamento: institucion.departamento || "",
          direccion: institucion.direccion || "",
          telefono: institucion.telefono || "",
          email: institucion.email || "",
          nombredirector: institucion.nombredirector || "",
          cargodirector: institucion.cargodirector || "",
          textolegal: institucion.textolegal || "",
        }
      : {
          nombre: "",
          ugel: "",
          distrito: "",
          provincia: "",
          departamento: "",
          direccion: "",
          telefono: "",
          email: "",
          nombredirector: "",
          cargodirector: "",
          textolegal: "",
        },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Información General */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Información General</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">
              Nombre <span className="text-destructive">*</span>
            </Label>
            <Input
              id="nombre"
              {...register("nombre")}
              placeholder="Nombre de la institución"
              disabled={isLoading}
            />
            {errors.nombre && <p className="text-sm text-destructive">{errors.nombre.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="ugel">
              UGEL <span className="text-destructive">*</span>
            </Label>
            <Input id="ugel" {...register("ugel")} placeholder="UGEL" disabled={isLoading} />
            {errors.ugel && <p className="text-sm text-destructive">{errors.ugel.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="distrito">
              Distrito <span className="text-destructive">*</span>
            </Label>
            <Input id="distrito" {...register("distrito")} placeholder="Distrito" disabled={isLoading} />
            {errors.distrito && <p className="text-sm text-destructive">{errors.distrito.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="provincia">Provincia</Label>
            <Input id="provincia" {...register("provincia")} placeholder="Provincia" disabled={isLoading} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="departamento">Departamento</Label>
            <Input
              id="departamento"
              {...register("departamento")}
              placeholder="Departamento"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="direccion">Dirección</Label>
            <Input id="direccion" {...register("direccion")} placeholder="Dirección" disabled={isLoading} />
          </div>
        </div>
      </div>

      {/* Información de Contacto */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Información de Contacto</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="telefono">Teléfono</Label>
            <Input id="telefono" {...register("telefono")} placeholder="Teléfono" disabled={isLoading} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="email@ejemplo.com"
              disabled={isLoading}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>
        </div>
      </div>

      {/* Información del Director */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Director(a)</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nombredirector">Nombre del Director</Label>
            <Input
              id="nombredirector"
              {...register("nombredirector")}
              placeholder="Nombre completo"
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cargodirector">Cargo</Label>
            <Input
              id="cargodirector"
              {...register("cargodirector")}
              placeholder="Director"
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      {/* Texto Legal */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Texto Legal</h3>
        <div className="space-y-2">
          <Label htmlFor="textolegal">Texto Legal</Label>
          <Textarea
            id="textolegal"
            {...register("textolegal")}
            placeholder="Texto legal que aparecerá en los certificados..."
            rows={4}
            className="resize-none"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-2 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Guardando..." : "Guardar Cambios"}
        </Button>
      </div>
    </form>
  );
}
