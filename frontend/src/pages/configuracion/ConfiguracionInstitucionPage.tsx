import { useState } from "react";
import { useInstitucionActiva, useUpdateInstitucion } from "@/hooks/useConfiguracionInstitucion";
import { SidebarLayout } from "@/components/layout/SidebarLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Mail, Phone, User, FileText, Pencil } from "lucide-react";
import { InstitucionModal } from "@/components/configuracion/InstitucionModal";
import type { ConfiguracionInstitucionForm } from "@/types/configuracionInstitucion.types";
import { toast } from "sonner";

export default function ConfiguracionInstitucionPage() {
  const { institucion, isLoading, isError, error } = useInstitucionActiva();
  const { mutate: updateInstitucion, isPending } = useUpdateInstitucion();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = () => {
    setIsModalOpen(true);
  };

  const handleSubmit = (data: ConfiguracionInstitucionForm) => {
    if (!institucion?.id) return;

    updateInstitucion(
      { id: institucion.id, data },
      {
        onSuccess: () => {
          toast.success("Institución actualizada correctamente");
          setIsModalOpen(false);
        },
        onError: (error: any) => {
          toast.error(error.response?.data?.message || "Error al actualizar la institución");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <SidebarLayout breadcrumbs={[{ label: "Configuración" }, { label: "Institución" }]}>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Cargando información...</h1>
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </SidebarLayout>
    );
  }

  if (isError) {
    return (
      <SidebarLayout breadcrumbs={[{ label: "Configuración" }, { label: "Institución" }]}>
        <div className="space-y-6">
          <h1 className="text-2xl font-bold text-red-600">Error al cargar configuración</h1>
          <Card>
            <CardHeader>
              <CardTitle>Detalles del Error</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-sm overflow-auto bg-muted p-4 rounded">
                {JSON.stringify({ isError, error }, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </div>
      </SidebarLayout>
    );
  }

  if (!institucion) {
    return (
      <SidebarLayout breadcrumbs={[{ label: "Configuración" }, { label: "Institución" }]}>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">No se encontró configuración</h2>
          <p className="text-muted-foreground">
            No hay una institución activa configurada en el sistema.
          </p>
        </div>
      </SidebarLayout>
    );
  }

  return (
    <SidebarLayout breadcrumbs={[{ label: "Configuración" }, { label: "Institución" }]}>
      <div className="space-y-6 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold tracking-tight">{institucion.nombre}</h1>
              <Badge variant="default">Activa</Badge>
            </div>
            <p className="text-muted-foreground">Código Modular: {institucion.codigomodular}</p>
          </div>
          <Button onClick={handleEdit}>
            <Pencil className="h-4 w-4 mr-2" />
            Editar
          </Button>
        </div>

        {/* Información General */}
        <Card>
          <CardHeader>
            <CardTitle>Información General</CardTitle>
            <CardDescription>Datos generales de la institución educativa</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Nombre</p>
                  <p className="text-sm text-muted-foreground">{institucion.nombre}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Código Modular</p>
                  <p className="text-sm text-muted-foreground">{institucion.codigomodular}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">UGEL</p>
                  <p className="text-sm text-muted-foreground">{institucion.ugel}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Ubicación</p>
                  <p className="text-sm text-muted-foreground">
                    {institucion.distrito}
                    {institucion.provincia && `, ${institucion.provincia}`}
                    {institucion.departamento && `, ${institucion.departamento}`}
                  </p>
                </div>
              </div>

              {institucion.direccion && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Dirección</p>
                    <p className="text-sm text-muted-foreground">{institucion.direccion}</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Información de Contacto */}
        {(institucion.telefono || institucion.email) && (
          <Card>
            <CardHeader>
              <CardTitle>Información de Contacto</CardTitle>
              <CardDescription>Datos de contacto de la institución</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {institucion.telefono && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Teléfono</p>
                      <p className="text-sm text-muted-foreground">{institucion.telefono}</p>
                    </div>
                  </div>
                )}

                {institucion.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">{institucion.email}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Información del Director */}
        {(institucion.nombredirector || institucion.cargodirector) && (
          <Card>
            <CardHeader>
              <CardTitle>Director(a)</CardTitle>
              <CardDescription>Información del director de la institución</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {institucion.nombredirector && (
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Nombre</p>
                      <p className="text-sm text-muted-foreground">{institucion.nombredirector}</p>
                    </div>
                  </div>
                )}

                {institucion.cargodirector && (
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Cargo</p>
                      <p className="text-sm text-muted-foreground">{institucion.cargodirector}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Texto Legal */}
        {institucion.textolegal && (
          <Card>
            <CardHeader>
              <CardTitle>Texto Legal</CardTitle>
              <CardDescription>Texto legal que aparece en los certificados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {institucion.textolegal}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Modal de Edición */}
        <InstitucionModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          institucion={institucion}
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </div>
    </SidebarLayout>
  );
}
