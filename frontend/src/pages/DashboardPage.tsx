import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { useAuth } from "@/hooks/useAuth"
import { AdminDashboard } from "@/components/dashboard/AdminDashboard"
import { EncargadoUgelDashboard } from "@/components/dashboard/EncargadoUgelDashboard"
import { DireccionDashboard } from "@/components/dashboard/DireccionDashboard"
import { MesaPartesDashboard } from "@/components/dashboard/MesaPartesDashboard"
import { EncargadoSiagecDashboard } from "@/components/dashboard/EncargadoSiagecDashboard"
import { EncargadoCajaDashboard } from "@/components/dashboard/EncargadoCajaDashboard"

export default function DashboardPage() {
  const { hasRole } = useAuth()

  // Determinar qué dashboard mostrar según el rol
  const renderDashboard = () => {
    if (hasRole('ADMIN')) {
      return <AdminDashboard />
    }
    if (hasRole('ENCARGADO_UGEL')) {
      return <EncargadoUgelDashboard />
    }
    if (hasRole('DIRECCION')) {
      return <DireccionDashboard />
    }
    if (hasRole('MESA_PARTES')) {
      return <MesaPartesDashboard />
    }
    if (hasRole('ENCARGADO_SIAGEC')) {
      return <EncargadoSiagecDashboard />
    }
    if (hasRole('ENCARGADO_CAJA')) {
      return <EncargadoCajaDashboard />
    }
    
    // Dashboard por defecto
    return <AdminDashboard />
  }

  return (
    <SidebarLayout
      breadcrumbs={[{ label: "Dashboard" }]}
    >
      {renderDashboard()}
    </SidebarLayout>
  )
}

