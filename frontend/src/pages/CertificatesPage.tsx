import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { SidebarLayout } from "@/components/layout/SidebarLayout"
import { Button } from "@/components/ui/button"
import { FileCheck, Plus } from "lucide-react"
import { CertificadosList } from "@/components/certificados/CertificadosList"
import { CertificadoFiltersComponent } from "@/components/certificados/CertificadoFilters"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useCertificados, useDescargarPdfCertificado } from "@/hooks/useCertificados"
import type { CertificadoFilters } from "@/types/certificado.types"
import { toast } from "sonner"

export default function CertificatesPage() {
  const navigate = useNavigate()

  const [filters, setFilters] = useState<CertificadoFilters>({
    estudiante: '',
    estado: '',
    page: 1,
    limit: 12,
  })

  const [isAnularDialogOpen, setIsAnularDialogOpen] = useState(false)
  const [selectedCertificadoId, setSelectedCertificadoId] = useState<string | null>(null)

  const {
    certificados,
    pagination,
    isLoading,
    anular,
  } = useCertificados(filters)

  const { mutate: descargarPdf } = useDescargarPdfCertificado()

  const handleView = (id: string) => {
    // TODO: Navegar a página de detalle del certificado
    toast.info(`Ver certificado ${id} - Página en desarrollo`)
  }

  const handleDownload = (id: string) => {
    descargarPdf(id)
  }

  const handleAnular = (id: string) => {
    setSelectedCertificadoId(id)
    setIsAnularDialogOpen(true)
  }

  const confirmAnular = () => {
    if (selectedCertificadoId) {
      anular(
        { id: selectedCertificadoId, motivo: 'Anulación solicitada por el usuario' },
        {
          onSuccess: () => {
            setIsAnularDialogOpen(false)
            setSelectedCertificadoId(null)
          },
        }
      )
    }
  }

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }))
  }

  const handleFiltersChange = (newFilters: CertificadoFilters) => {
    setFilters(newFilters)
  }

  const handleCreateCertificate = () => {
    // TODO: Navegar a página de crear certificado
    toast.info('Crear certificado - Página en desarrollo')
  }

  const handleValidateCertificate = () => {
    navigate('/verify')
  }

  return (
    <SidebarLayout breadcrumbs={[{ label: "Certificados" }]}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Certificados</h1>
            <p className="text-muted-foreground mt-2">
              Gestiona y emite certificados para los estudiantes
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleValidateCertificate}>
              <FileCheck className="mr-2 h-4 w-4" />
              Validar Certificado
            </Button>
            <Button onClick={handleCreateCertificate}>
              <Plus className="mr-2 h-4 w-4" />
              Emitir Certificado
            </Button>
          </div>
        </div>

        {/* Filtros */}
        <CertificadoFiltersComponent
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />

        {/* Lista de certificados */}
        <CertificadosList
          certificados={certificados}
          isLoading={isLoading}
          pagination={pagination}
          onPageChange={handlePageChange}
          onView={handleView}
          onDownload={handleDownload}
          onAnular={handleAnular}
        />

        {/* Dialog de confirmación para anular */}
        <AlertDialog open={isAnularDialogOpen} onOpenChange={setIsAnularDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>¿Anular certificado?</AlertDialogTitle>
              <AlertDialogDescription>
                Esta acción anulará el certificado. El certificado no se eliminará pero quedará marcado como anulado.
                ¿Estás seguro de continuar?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancelar</AlertDialogCancel>
              <AlertDialogAction onClick={confirmAnular}>
                Anular certificado
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </SidebarLayout>
  )
}
