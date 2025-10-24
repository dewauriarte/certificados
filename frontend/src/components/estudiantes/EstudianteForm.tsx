import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { EstudianteForm as EstudianteFormType, Estudiante } from "@/types/estudiante.types"
import { estudianteSchema } from "@/schemas/estudiante.schemas"

interface EstudianteFormProps {
  estudiante?: Estudiante
  onSubmit: (data: EstudianteFormType) => void
  onCancel?: () => void
  isLoading?: boolean
}

export function EstudianteForm({ estudiante, onSubmit, onCancel, isLoading }: EstudianteFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EstudianteFormType>({
    resolver: zodResolver(estudianteSchema) as any,
    defaultValues: estudiante ? {
      dni: estudiante.dni,
      apellidopaterno: estudiante.apellidopaterno,
      apellidomaterno: estudiante.apellidomaterno,
      nombres: estudiante.nombres,
      fechanacimiento: estudiante.fechanacimiento?.split('T')[0],
      lugarnacimiento: estudiante.lugarnacimiento || '',
      sexo: (estudiante.sexo || 'M') as 'M' | 'F',
      email: estudiante.email || '',
      telefono: estudiante.telefono || '',
      direccion: estudiante.direccion || '',
      observaciones: estudiante.observaciones || '',
    } : {
      dni: '',
      apellidopaterno: '',
      apellidomaterno: '',
      nombres: '',
      fechanacimiento: '',
      lugarnacimiento: '',
      sexo: 'M' as 'M' | 'F',
      email: '',
      telefono: '',
      direccion: '',
      observaciones: '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {/* DNI */}
        <div className="space-y-2">
          <Label htmlFor="dni">
            DNI <span className="text-destructive">*</span>
          </Label>
          <Input
            id="dni"
            {...register('dni')}
            maxLength={8}
            placeholder="12345678"
            disabled={!!estudiante || isLoading}
          />
          {errors.dni && <p className="text-sm text-destructive">{errors.dni.message}</p>}
        </div>

        {/* Sexo */}
        <div className="space-y-2">
          <Label htmlFor="sexo">
            Sexo <span className="text-destructive">*</span>
          </Label>
          <select
            id="sexo"
            {...register('sexo')}
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isLoading}
          >
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
          {errors.sexo && <p className="text-sm text-destructive">{errors.sexo.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Apellido Paterno */}
        <div className="space-y-2">
          <Label htmlFor="apellidopaterno">
            Apellido Paterno <span className="text-destructive">*</span>
          </Label>
          <Input
            id="apellidopaterno"
            {...register('apellidopaterno')}
            placeholder="Pérez"
            disabled={isLoading}
          />
          {errors.apellidopaterno && (
            <p className="text-sm text-destructive">{errors.apellidopaterno.message}</p>
          )}
        </div>

        {/* Apellido Materno */}
        <div className="space-y-2">
          <Label htmlFor="apellidomaterno">
            Apellido Materno <span className="text-destructive">*</span>
          </Label>
          <Input
            id="apellidomaterno"
            {...register('apellidomaterno')}
            placeholder="García"
            disabled={isLoading}
          />
          {errors.apellidomaterno && (
            <p className="text-sm text-destructive">{errors.apellidomaterno.message}</p>
          )}
        </div>
      </div>

      {/* Nombres */}
      <div className="space-y-2">
        <Label htmlFor="nombres">
          Nombres <span className="text-destructive">*</span>
        </Label>
        <Input
          id="nombres"
          {...register('nombres')}
          placeholder="Juan Carlos"
          disabled={isLoading}
        />
        {errors.nombres && <p className="text-sm text-destructive">{errors.nombres.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Fecha de Nacimiento */}
        <div className="space-y-2">
          <Label htmlFor="fechanacimiento">
            Fecha de Nacimiento <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fechanacimiento"
            type="date"
            {...register('fechanacimiento')}
            disabled={isLoading}
            className="text-foreground"
          />
          {errors.fechanacimiento && (
            <p className="text-sm text-destructive">{errors.fechanacimiento.message}</p>
          )}
        </div>

        {/* Lugar de Nacimiento */}
        <div className="space-y-2">
          <Label htmlFor="lugarnacimiento">Lugar de Nacimiento</Label>
          <Input
            id="lugarnacimiento"
            {...register('lugarnacimiento')}
            placeholder="Puno, Perú"
            disabled={isLoading}
          />
          {errors.lugarnacimiento && (
            <p className="text-sm text-destructive">{errors.lugarnacimiento.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            placeholder="estudiante@example.com"
            disabled={isLoading}
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        {/* Teléfono */}
        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono</Label>
          <Input
            id="telefono"
            {...register('telefono')}
            placeholder="999999999"
            disabled={isLoading}
          />
          {errors.telefono && <p className="text-sm text-destructive">{errors.telefono.message}</p>}
        </div>
      </div>

      {/* Dirección */}
      <div className="space-y-2">
        <Label htmlFor="direccion">Dirección</Label>
        <Input
          id="direccion"
          {...register('direccion')}
          placeholder="Jr. Los Andes 123"
          disabled={isLoading}
        />
      </div>

      {/* Observaciones */}
      <div className="space-y-2">
        <Label htmlFor="observaciones">Observaciones</Label>
        <textarea
          id="observaciones"
          {...register('observaciones')}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Información adicional..."
          disabled={isLoading}
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Guardando...' : estudiante ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  )
}
