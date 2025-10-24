import { useNavigate } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EstudianteForm } from "@/components/estudiantes/EstudianteForm"
import { useEstudiantes } from "@/hooks/useEstudiantes"
import type { EstudianteForm as EstudianteFormType } from "@/types/estudiante.types"

export default function EstudianteCreatePage() {
  const navigate = useNavigate()
  const { create, isCreating } = useEstudiantes()

  const handleSubmit = (data: EstudianteFormType) => {
    create(data, {
      onSuccess: () => {
        navigate('/estudiantes')
      },
    })
  }

  const handleCancel = () => {
    navigate('/estudiantes')
  }

  return (
    <SidebarLayout
      breadcrumbs={[
        { label: "Estudiantes", href: "/estudiantes" },
        { label: "Nuevo Estudiante" }
      ]}
    >
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={handleCancel}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Nuevo Estudiante</h1>
            <p className="text-muted-foreground">
              Completa el formulario para registrar un nuevo estudiante
            </p>
          </div>
        </div>

        {/* Formulario */}
        <Card>
          <CardHeader>
            <CardTitle>Información del Estudiante</CardTitle>
            <CardDescription>
              Los campos marcados con <span className="text-destructive">*</span> son obligatorios
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EstudianteForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isCreating}
            />
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  )
}
