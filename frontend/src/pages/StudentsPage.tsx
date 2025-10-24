import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Upload, Plus } from "lucide-react"

export default function StudentsPage() {
  const students = [
    {
      id: 1,
      name: "Juan Pérez",
      email: "juan.perez@ejemplo.com",
      initials: "JP",
    },
    {
      id: 2,
      name: "María García",
      email: "maria.garcia@ejemplo.com",
      initials: "MG",
    },
    {
      id: 3,
      name: "Carlos López",
      email: "carlos.lopez@ejemplo.com",
      initials: "CL",
    },
  ]

  return (
    <SidebarLayout breadcrumbs={[{ label: "Estudiantes" }]}>
      {/* Header con botones de acción */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Lista de Estudiantes</h1>
          <p className="text-muted-foreground mt-2">
            Gestiona y visualiza todos los estudiantes registrados
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="default">
            <Upload className="mr-2 h-4 w-4" />
            Importar
          </Button>
          <Button size="default">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Estudiante
          </Button>
        </div>
      </div>

      {/* Lista de estudiantes */}
      <div className="bg-card rounded-lg border mt-6">
        <div className="divide-y">
          {students.map((student) => (
            <div
              key={student.id}
              className="flex items-center justify-between p-6 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {student.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  Ver Certificados
                </Button>
                <Button variant="ghost" size="sm">
                  Editar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SidebarLayout>
  )
}
