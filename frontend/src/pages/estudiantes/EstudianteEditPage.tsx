import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { EstudianteForm } from "@/components/estudiantes/EstudianteForm"
import { useEstudiante } from "@/hooks/useEstudiantes"
import type { EstudianteForm as EstudianteFormType } from "@/types/estudiante.types"

export default function EstudianteEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  
  const { estudiante, isLoading, isError, update, isUpdating } = useEstudiante(id)

  const handleSubmit = (data: EstudianteFormType) => {
    update(data, {
      onSuccess: () => {
        navigate(`/estudiantes/${id}`)
      },
    })
  }

  const handleCancel = () => {
    navigate(`/estudiantes/${id}`)
  }

  if (isLoading) {
    return (
      <SidebarLayout
        breadcrumbs={[
          { label: "Estudiantes", href: "/estudiantes" },
          { label: "Cargando..." }
        ]}
      >
        <div className="space-y-6 max-w-4xl">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </SidebarLayout>
    )
  }

  if (isError || !estudiante) {
    return (
      <SidebarLayout
        breadcrumbs={[
          { label: "Estudiantes", href: "/estudiantes" },
          { label: "Error" }
        ]}
      >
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
        { label: estudiante.nombrecompleto || "Estudiante", href: `/estudiantes/${id}` },
        { label: "Editar" }
      ]}
    >
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={handleCancel}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Editar Estudiante</h1>
            <p className="text-muted-foreground">
              Actualiza la información de {estudiante.nombrecompleto}
            </p>
          </div>
        </div>

        {/* Formulario */}
        <Card>
          <CardHeader>
            <CardTitle>Información del Estudiante</CardTitle>
            <CardDescription>
              Los campos marcados con <span className="text-destructive">*</span> son obligatorios.
              El DNI no puede ser modificado.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EstudianteForm
              estudiante={estudiante}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isUpdating}
            />
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  )
}
