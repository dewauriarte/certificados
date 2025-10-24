import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, Edit, Trash2, ClipboardList, FileText, Calendar, User, Mail, Phone, MapPin } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useEstudiante } from "@/hooks/useEstudiantes"
import { useEstudiantes } from "@/hooks/useEstudiantes"
import { toast } from "sonner"

export default function EstudianteDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const { estudiante, isLoading, isError } = useEstudiante(id)
  const { delete: deleteEstudiante, changeEstado } = useEstudiantes()

  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date()
    const nacimiento = new Date(fechaNacimiento)
    let edad = hoy.getFullYear() - nacimiento.getFullYear()
    const mes = hoy.getMonth() - nacimiento.getMonth()
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--
    }
    return edad
  }

  const handleEdit = () => {
    navigate(`/estudiantes/${id}/editar`)
  }

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de eliminar este estudiante?')) {
      deleteEstudiante(id!, {
        onSuccess: () => {
          navigate('/estudiantes')
        },
      })
    }
  }

  const handleChangeEstado = () => {
    if (estudiante) {
      const nuevoEstado = estudiante.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO'
      changeEstado(
        { id: id!, estado: nuevoEstado },
        {
          onSuccess: () => {
            toast.success(`Estado cambiado a ${nuevoEstado}`)
          },
        }
      )
    }
  }

  if (isLoading) {
    return (
      <SidebarLayout breadcrumbs={[{ label: "Estudiantes", href: "/estudiantes" }, { label: "Cargando..." }]}>
        <div className="space-y-6">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </SidebarLayout>
    )
  }

  if (isError || !estudiante) {
    return (
      <SidebarLayout breadcrumbs={[{ label: "Estudiantes", href: "/estudiantes" }, { label: "Error" }]}>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Estudiante no encontrado</h2>
          <Button onClick={() => navigate('/estudiantes')} className="mt-4">
            Volver a estudiantes
          </Button>
        </div>
      </SidebarLayout>
    )
  }

  return (
    <SidebarLayout
      breadcrumbs={[
        { label: "Estudiantes", href: "/estudiantes" },
        { label: estudiante.nombrecompleto || "Detalle" }
      ]}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => navigate('/estudiantes')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold tracking-tight">{estudiante.nombrecompleto}</h1>
                <Badge variant={estudiante.estado === 'ACTIVO' ? 'default' : 'secondary'}>
                  {estudiante.estado}
                </Badge>
              </div>
              <p className="text-muted-foreground">DNI: {estudiante.dni}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleChangeEstado}>
              {estudiante.estado === 'ACTIVO' ? 'Desactivar' : 'Activar'}
            </Button>
            <Button variant="outline" onClick={handleEdit}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-2" />
              Eliminar
            </Button>
          </div>
        </div>

        {/* Información Personal */}
        <Card>
          <CardHeader>
            <CardTitle>Información Personal</CardTitle>
            <CardDescription>Datos personales del estudiante</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Nombres</p>
                    <p className="text-sm text-muted-foreground">{estudiante.nombres}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Apellido Paterno</p>
                    <p className="text-sm text-muted-foreground">{estudiante.apellidopaterno}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Apellido Materno</p>
                    <p className="text-sm text-muted-foreground">{estudiante.apellidomaterno}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Fecha de Nacimiento</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(estudiante.fechanacimiento).toLocaleDateString()} ({calcularEdad(estudiante.fechanacimiento)} años)
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                {estudiante.sexo && (
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Sexo</p>
                      <p className="text-sm text-muted-foreground">
                        {estudiante.sexo === 'M' ? 'Masculino' : 'Femenino'}
                      </p>
                    </div>
                  </div>
                )}
                {estudiante.lugarnacimiento && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Lugar de Nacimiento</p>
                      <p className="text-sm text-muted-foreground">{estudiante.lugarnacimiento}</p>
                    </div>
                  </div>
                )}
                {estudiante.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">{estudiante.email}</p>
                    </div>
                  </div>
                )}
                {estudiante.telefono && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Teléfono</p>
                      <p className="text-sm text-muted-foreground">{estudiante.telefono}</p>
                    </div>
                  </div>
                )}
                {estudiante.direccion && (
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Dirección</p>
                      <p className="text-sm text-muted-foreground">{estudiante.direccion}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {estudiante.observaciones && (
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm font-medium mb-2">Observaciones</p>
                <p className="text-sm text-muted-foreground">{estudiante.observaciones}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Secciones adicionales - Placeholder */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Solicitudes
              </CardTitle>
              <CardDescription>Historial de solicitudes de certificados</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                Próximamente
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Certificados
              </CardTitle>
              <CardDescription>Certificados emitidos al estudiante</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                Próximamente
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </SidebarLayout>
  )
}
