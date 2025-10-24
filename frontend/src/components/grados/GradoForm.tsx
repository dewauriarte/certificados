import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { GradoForm as GradoFormType, Grado } from "@/types/grado.types"
import type { NivelEducativo } from "@/types/nivelEducativo.types"

const gradoSchema = z.object({
  nivel_id: z.string().min(1, "El nivel educativo es requerido"),
  numero: z.coerce.number()
    .int()
    .min(1, "El número de grado debe ser mayor a 0"),
  nombre: z.string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50, "El nombre no puede exceder 50 caracteres"),
  nombrecorto: z.string()
    .max(20, "El nombre corto no puede exceder 20 caracteres")
    .optional(),
  orden: z.coerce.number()
    .int()
    .min(1, "El orden debe ser mayor a 0"),
  activo: z.boolean().optional(),
})

interface GradoFormProps {
  grado?: Grado
  niveles?: NivelEducativo[]
  onSubmit: (data: GradoFormType) => void
  onCancel?: () => void
  isLoading?: boolean
}

export function GradoForm({ grado, niveles = [], onSubmit, onCancel, isLoading }: GradoFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<GradoFormType>({
    resolver: zodResolver(gradoSchema) as any,
    defaultValues: grado ? {
      nivel_id: grado.nivel_id,
      numero: grado.numero,
      nombre: grado.nombre,
      nombrecorto: grado.nombrecorto || '',
      orden: grado.orden,
      activo: grado.activo,
    } : {
      nivel_id: '',
      numero: 1,
      nombre: '',
      nombrecorto: '',
      orden: 1,
      activo: true,
    },
  })

  const activo = watch('activo')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Nivel Educativo */}
      <div className="space-y-2">
        <Label htmlFor="nivel_id">
          Nivel Educativo <span className="text-destructive">*</span>
        </Label>
        <select
          id="nivel_id"
          {...register('nivel_id')}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isLoading}
        >
          <option value="">Seleccione un nivel</option>
          {niveles.map((nivel) => (
            <option key={nivel.id} value={nivel.id}>
              {nivel.nombre}
            </option>
          ))}
        </select>
        {errors.nivel_id && <p className="text-sm text-destructive">{errors.nivel_id.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Número */}
        <div className="space-y-2">
          <Label htmlFor="numero">
            Número <span className="text-destructive">*</span>
          </Label>
          <Input
            id="numero"
            type="number"
            {...register('numero')}
            min={1}
            placeholder="1"
            disabled={isLoading}
          />
          {errors.numero && <p className="text-sm text-destructive">{errors.numero.message}</p>}
        </div>

        {/* Orden */}
        <div className="space-y-2">
          <Label htmlFor="orden">
            Orden <span className="text-destructive">*</span>
          </Label>
          <Input
            id="orden"
            type="number"
            {...register('orden')}
            min={1}
            placeholder="1"
            disabled={isLoading}
          />
          {errors.orden && <p className="text-sm text-destructive">{errors.orden.message}</p>}
        </div>
      </div>

      {/* Nombre */}
      <div className="space-y-2">
        <Label htmlFor="nombre">
          Nombre <span className="text-destructive">*</span>
        </Label>
        <Input
          id="nombre"
          {...register('nombre')}
          placeholder="Primer Grado"
          disabled={isLoading}
        />
        {errors.nombre && <p className="text-sm text-destructive">{errors.nombre.message}</p>}
      </div>

      {/* Nombre Corto */}
      <div className="space-y-2">
        <Label htmlFor="nombrecorto">Nombre Corto</Label>
        <Input
          id="nombrecorto"
          {...register('nombrecorto')}
          placeholder="1°"
          disabled={isLoading}
        />
        {errors.nombrecorto && <p className="text-sm text-destructive">{errors.nombrecorto.message}</p>}
      </div>

      {/* Activo */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="activo"
          checked={activo}
          onCheckedChange={(checked) => setValue('activo', checked as boolean)}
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
          {isLoading ? 'Guardando...' : grado ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  )
}
