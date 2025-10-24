import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { configuracionInstitucionService } from '@/services/configuracionInstitucion.service';
import type { ConfiguracionInstitucionForm } from '@/types/configuracionInstitucion.types';

/**
 * Hook para obtener la institución activa
 */
export const useInstitucionActiva = () => {
  const {
    data: institucion,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['configuracion-institucion', 'activa'],
    queryFn: () => configuracionInstitucionService.getActiva(),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  return {
    institucion: institucion?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para gestionar instituciones
 */
export const useConfiguracionInstitucion = (includeInactivas: boolean = false) => {
  const queryClient = useQueryClient();

  // Query para listar instituciones
  const {
    data: instituciones,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['configuracion-institucion', includeInactivas],
    queryFn: () => configuracionInstitucionService.getAll(includeInactivas),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  // Mutation para crear institución
  const createMutation = useMutation({
    mutationFn: (data: ConfiguracionInstitucionForm) =>
      configuracionInstitucionService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion'] });
      toast.success('Institución creada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al crear institución';
      toast.error(message);
    },
  });

  // Mutation para actualizar institución
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ConfiguracionInstitucionForm> }) =>
      configuracionInstitucionService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion'] });
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion', variables.id] });
      toast.success('Institución actualizada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar institución';
      toast.error(message);
    },
  });

  // Mutation para activar institución
  const activarMutation = useMutation({
    mutationFn: (id: string) => configuracionInstitucionService.activar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion'] });
      toast.success('Institución activada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al activar institución';
      toast.error(message);
    },
  });

  // Mutation para eliminar institución
  const deleteMutation = useMutation({
    mutationFn: (id: string) => configuracionInstitucionService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion'] });
      toast.success('Institución eliminada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al eliminar institución';
      toast.error(message);
    },
  });

  return {
    // Data
    instituciones: instituciones?.data || [],

    // Loading states
    isLoading,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isActivating: activarMutation.isPending,

    // Error states
    isError,
    error,

    // Actions
    refetch,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    activar: activarMutation.mutate,
    delete: deleteMutation.mutate,

    // Async actions (returns promise)
    createAsync: createMutation.mutateAsync,
    updateAsync: updateMutation.mutateAsync,
    activarAsync: activarMutation.mutateAsync,
    deleteAsync: deleteMutation.mutateAsync,
  };
};

/**
 * Hook para obtener una institución por ID
 */
export const useInstitucionById = (id: string | undefined) => {
  const queryClient = useQueryClient();

  const {
    data: institucion,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['configuracion-institucion', id],
    queryFn: () => configuracionInstitucionService.getById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  // Mutation para actualizar esta institución específica
  const updateMutation = useMutation({
    mutationFn: (data: Partial<ConfiguracionInstitucionForm>) =>
      configuracionInstitucionService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion'] });
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion', id] });
      toast.success('Institución actualizada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar institución';
      toast.error(message);
    },
  });

  return {
    institucion: institucion?.data,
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
 * Hook para obtener estadísticas
 */
export const useEstadisticasInstitucion = () => {
  const {
    data: estadisticas,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['configuracion-institucion', 'estadisticas'],
    queryFn: () => configuracionInstitucionService.getEstadisticas(),
    staleTime: 1000 * 60, // 1 minuto
    retry: 1,
  });

  return {
    estadisticas: estadisticas?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para actualizar una institución (simplificado)
 */
export const useUpdateInstitucion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ConfiguracionInstitucionForm> }) =>
      configuracionInstitucionService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion'] });
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion', 'activa'] });
      queryClient.invalidateQueries({ queryKey: ['configuracion-institucion', variables.id] });
    },
  });
};
