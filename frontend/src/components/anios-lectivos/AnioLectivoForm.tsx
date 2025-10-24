import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import type { AnioLectivoForm as AnioLectivoFormType, AnioLectivo } from "@/types/anioLectivo.types"

const anioLectivoSchema = z.object({
  anio: z.coerce.number()
    .int()
    .min(1985, "El año debe ser desde 1985")
    .max(2013, "El año debe ser hasta 2013"),
  fechainicio: z.string().min(1, "La fecha de inicio es requerida"),
  fechafin: z.string().min(1, "La fecha de fin es requerida"),
  observaciones: z.string().optional(),
  activo: z.boolean().optional(),
}).refine(
  (data) => new Date(data.fechafin) > new Date(data.fechainicio),
  {
    message: "La fecha de fin debe ser posterior a la fecha de inicio",
    path: ["fechafin"],
  }
)

interface AnioLectivoFormProps {
  anioLectivo?: AnioLectivo
  onSubmit: (data: AnioLectivoFormType) => void
  onCancel?: () => void
  isLoading?: boolean
}

export function AnioLectivoForm({ anioLectivo, onSubmit, onCancel, isLoading }: AnioLectivoFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AnioLectivoFormType>({
    resolver: zodResolver(anioLectivoSchema) as any,
    defaultValues: anioLectivo ? {
      anio: anioLectivo.anio,
      fechainicio: anioLectivo.fechainicio.split('T')[0],
      fechafin: anioLectivo.fechafin.split('T')[0],
      observaciones: anioLectivo.observaciones || '',
      activo: anioLectivo.activo,
    } : {
      anio: new Date().getFullYear(),
      fechainicio: '',
      fechafin: '',
      observaciones: '',
      activo: false,
    },
  })

  const activo = watch('activo')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Año */}
      <div className="space-y-2">
        <Label htmlFor="anio">
          Año <span className="text-destructive">*</span>
        </Label>
        <Input
          id="anio"
          type="number"
          {...register('anio')}
          min={1985}
          max={2013}
          placeholder="2000"
          disabled={!!anioLectivo || isLoading}
        />
        <p className="text-xs text-muted-foreground">Debe estar entre 1985 y 2013</p>
        {errors.anio && <p className="text-sm text-destructive">{errors.anio.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Fecha Inicio */}
        <div className="space-y-2">
          <Label htmlFor="fechainicio">
            Fecha Inicio <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fechainicio"
            type="date"
            {...register('fechainicio')}
            disabled={isLoading}
          />
          {errors.fechainicio && (
            <p className="text-sm text-destructive">{errors.fechainicio.message}</p>
          )}
        </div>

        {/* Fecha Fin */}
        <div className="space-y-2">
          <Label htmlFor="fechafin">
            Fecha Fin <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fechafin"
            type="date"
            {...register('fechafin')}
            disabled={isLoading}
          />
          {errors.fechafin && (
            <p className="text-sm text-destructive">{errors.fechafin.message}</p>
          )}
        </div>
      </div>

      {/* Observaciones */}
      <div className="space-y-2">
        <Label htmlFor="observaciones">Observaciones</Label>
        <textarea
          id="observaciones"
          {...register('observaciones')}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Información adicional sobre el año lectivo..."
          disabled={isLoading}
        />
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
          Marcar como año activo
          <span className="text-xs text-muted-foreground block">
            Solo un año puede estar activo a la vez
          </span>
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
          {isLoading ? 'Guardando...' : anioLectivo ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  )
}
