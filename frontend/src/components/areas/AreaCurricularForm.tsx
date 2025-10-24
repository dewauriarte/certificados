import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { AreaCurricularForm as AreaCurricularFormType, AreaCurricular } from "@/types/areaCurricular.types"

const areaCurricularSchema = z.object({
  codigo: z.string()
    .min(1, "El código es requerido")
    .max(20, "El código no puede exceder 20 caracteres")
    .regex(/^[A-Za-z0-9_-]+$/, "El código solo puede contener letras, números, guiones y guiones bajos"),
  nombre: z.string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(150, "El nombre no puede exceder 150 caracteres"),
  orden: z.coerce.number()
    .int()
    .min(1, "El orden debe ser mayor a 0"),
  escompetenciatransversal: z.boolean().optional(),
  activo: z.boolean().optional(),
})

interface AreaCurricularFormProps {
  area?: AreaCurricular
  onSubmit: (data: AreaCurricularFormType) => void
  onCancel?: () => void
  isLoading?: boolean
}

export function AreaCurricularForm({ area, onSubmit, onCancel, isLoading }: AreaCurricularFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AreaCurricularFormType>({
    resolver: zodResolver(areaCurricularSchema) as any,
    defaultValues: area ? {
      codigo: area.codigo,
      nombre: area.nombre,
      orden: area.orden,
      escompetenciatransversal: area.escompetenciatransversal,
      activo: area.activo,
    } : {
      codigo: '',
      nombre: '',
      orden: 1,
      escompetenciatransversal: false,
      activo: true,
    },
  })

  const escompetenciatransversal = watch('escompetenciatransversal')
  const activo = watch('activo')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Código */}
      <div className="space-y-2">
        <Label htmlFor="codigo">
          Código <span className="text-destructive">*</span>
        </Label>
        <Input
          id="codigo"
          {...register('codigo')}
          placeholder="MAT, COM, CTA"
          disabled={!!area || isLoading}
          className="uppercase"
        />
        <p className="text-xs text-muted-foreground">
          Solo letras, números, guiones y guiones bajos
        </p>
        {errors.codigo && <p className="text-sm text-destructive">{errors.codigo.message}</p>}
      </div>

      {/* Nombre */}
      <div className="space-y-2">
        <Label htmlFor="nombre">
          Nombre <span className="text-destructive">*</span>
        </Label>
        <Input
          id="nombre"
          {...register('nombre')}
          placeholder="Matemática, Comunicación, Ciencia y Tecnología"
          disabled={isLoading}
        />
        {errors.nombre && <p className="text-sm text-destructive">{errors.nombre.message}</p>}
      </div>

      {/* Orden */}
      <div className="space-y-2">
        <Label htmlFor="orden">
          Orden de Visualización <span className="text-destructive">*</span>
        </Label>
        <Input
          id="orden"
          type="number"
          {...register('orden')}
          min={1}
          placeholder="1"
          disabled={isLoading}
        />
        <p className="text-xs text-muted-foreground">
          Define el orden de aparición en las listas
        </p>
        {errors.orden && <p className="text-sm text-destructive">{errors.orden.message}</p>}
      </div>

      {/* Competencia Transversal */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="escompetenciatransversal"
          checked={escompetenciatransversal}
          onCheckedChange={(checked: boolean) => setValue('escompetenciatransversal', checked)}
          disabled={isLoading}
        />
        <Label htmlFor="escompetenciatransversal" className="cursor-pointer">
          Marcar como competencia transversal
          <span className="text-xs text-muted-foreground block">
            Ej: Se desenvuelve en entornos virtuales, Gestiona su aprendizaje
          </span>
        </Label>
      </div>

      {/* Activo */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="activo"
          checked={activo}
          onCheckedChange={(checked: boolean) => setValue('activo', checked)}
          disabled={isLoading}
        />
        <Label htmlFor="activo" className="cursor-pointer">
          Activo
        </Label>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Guardando...' : area ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  )
}
