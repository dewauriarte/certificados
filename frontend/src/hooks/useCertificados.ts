import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { certificadosService } from '@/services/certificados.service';
import type { CertificadoFilters, CertificadoForm } from '@/types/certificado.types';

/**
 * Hook para gestionar certificados con filtros y paginación
 */
export const useCertificados = (filters?: CertificadoFilters) => {
  const queryClient = useQueryClient();

  // Query para listar certificados
  const {
    data: response,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['certificados', filters],
    queryFn: () => certificadosService.getAll(filters),
    staleTime: 1000 * 30, // 30 segundos
    retry: 1,
  });

  // Mutation para crear certificado
  const createMutation = useMutation({
    mutationFn: (data: CertificadoForm) => certificadosService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificados'] });
      toast.success('Certificado creado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al crear certificado';
      toast.error(message);
    },
  });

  // Mutation para actualizar certificado
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CertificadoForm> }) =>
      certificadosService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['certificados'] });
      queryClient.invalidateQueries({ queryKey: ['certificado', variables.id] });
      toast.success('Certificado actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar certificado';
      toast.error(message);
    },
  });

  // Mutation para anular certificado
  const anularMutation = useMutation({
    mutationFn: ({ id, motivo }: { id: string; motivo: string }) =>
      certificadosService.anular(id, motivo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificados'] });
      toast.success('Certificado anulado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al anular certificado';
      toast.error(message);
    },
  });

  // Mutation para generar PDF
  const generarPdfMutation = useMutation({
    mutationFn: (id: string) => certificadosService.generarPdf(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificados'] });
      toast.success('PDF generado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al generar PDF';
      toast.error(message);
    },
  });

  // Mutation para eliminar certificado
  const deleteMutation = useMutation({
    mutationFn: (id: string) => certificadosService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificados'] });
      toast.success('Certificado eliminado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al eliminar certificado';
      toast.error(message);
    },
  });

  return {
    // Data
    certificados: response?.data || [],
    pagination: response?.pagination || { page: 1, limit: 12, total: 0, totalPages: 0 },

    // Loading states
    isLoading,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isAnulando: anularMutation.isPending,
    isGenerandoPdf: generarPdfMutation.isPending,

    // Error states
    isError,
    error,

    // Actions
    refetch,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    anular: anularMutation.mutate,
    generarPdf: generarPdfMutation.mutate,
    delete: deleteMutation.mutate,

    // Async actions (returns promise)
    createAsync: createMutation.mutateAsync,
    updateAsync: updateMutation.mutateAsync,
    anularAsync: anularMutation.mutateAsync,
    generarPdfAsync: generarPdfMutation.mutateAsync,
    deleteAsync: deleteMutation.mutateAsync,
  };
};

/**
 * Hook para obtener un certificado por ID
 */
export const useCertificado = (id: string | undefined) => {
  const queryClient = useQueryClient();

  const {
    data: response,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['certificado', id],
    queryFn: () => certificadosService.getById(id!),
    enabled: !!id,
    staleTime: 1000 * 60, // 1 minuto
    retry: 1,
  });

  // Mutation para actualizar este certificado específico
  const updateMutation = useMutation({
    mutationFn: (data: Partial<CertificadoForm>) =>
      certificadosService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificados'] });
      queryClient.invalidateQueries({ queryKey: ['certificado', id] });
      toast.success('Certificado actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar certificado';
      toast.error(message);
    },
  });

  return {
    certificado: response?.data,
    isLoading,
    isError,
    error,
    refetch,
    update: updateMutation.mutate,
    updateAsync: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
  };
};

/**
 * Hook para obtener certificado con detalles completos
 */
export const useCertificadoWithDetails = (id: string | undefined) => {
  const {
    data: response,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['certificado', id, 'details'],
    queryFn: () => certificadosService.getWithDetails(id!),
    enabled: !!id,
    staleTime: 1000 * 60, // 1 minuto
    retry: 1,
  });

  return {
    certificado: response?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener estadísticas de certificados
 */
export const useEstadisticasCertificados = () => {
  const {
    data: response,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['certificados', 'estadisticas'],
    queryFn: () => certificadosService.getEstadisticas(),
    staleTime: 1000 * 60, // 1 minuto
    retry: 1,
  });

  return {
    estadisticas: response?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para descargar PDF de un certificado
 */
export const useDescargarPdfCertificado = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const blob = await certificadosService.descargarPdf(id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `certificado-${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
    onSuccess: () => {
      toast.success('PDF descargado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al descargar PDF';
      toast.error(message);
    },
  });
};

