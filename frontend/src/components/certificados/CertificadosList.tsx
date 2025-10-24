import { FileCheck, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CertificadoCard } from "./CertificadoCard"
import type { Certificado } from "@/types/certificado.types"

interface CertificadosListProps {
  certificados: Certificado[]
  isLoading?: boolean
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  onPageChange?: (page: number) => void
  onView?: (id: string) => void
  onDownload?: (id: string) => void
  onAnular?: (id: string) => void
}

export function CertificadosList({
  certificados,
  isLoading,
  pagination,
  onPageChange,
  onView,
  onDownload,
  onAnular,
}: CertificadosListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-48 bg-muted/50 rounded-xl animate-pulse"
          />
        ))}
      </div>
    )
  }

  if (certificados.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-4 mb-4">
          <FileCheck className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No hay certificados</h3>
        <p className="text-muted-foreground text-sm max-w-md">
          No se encontraron certificados con los filtros aplicados.
          Intenta con otros criterios de búsqueda.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Lista de certificados */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {certificados.map((certificado) => (
          <CertificadoCard
            key={certificado.id}
            certificado={certificado}
            onView={onView}
            onDownload={onDownload}
            onAnular={onAnular}
          />
        ))}
      </div>

      {/* Paginación */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-muted-foreground">
            Mostrando {((pagination.page - 1) * pagination.limit) + 1} a{' '}
            {Math.min(pagination.page * pagination.limit, pagination.total)} de{' '}
            {pagination.total} certificados
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange?.(pagination.page - 1)}
              disabled={pagination.page === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Anterior
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                let pageNum: number
                if (pagination.totalPages <= 5) {
                  pageNum = i + 1
                } else if (pagination.page <= 3) {
                  pageNum = i + 1
                } else if (pagination.page >= pagination.totalPages - 2) {
                  pageNum = pagination.totalPages - 4 + i
                } else {
                  pageNum = pagination.page - 2 + i
                }

                return (
                  <Button
                    key={pageNum}
                    variant={pagination.page === pageNum ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onPageChange?.(pageNum)}
                    className="w-9"
                  >
                    {pageNum}
                  </Button>
                )
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange?.(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
            >
              Siguiente
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

