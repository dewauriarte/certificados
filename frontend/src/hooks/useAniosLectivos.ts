import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { anioLectivoService } from '@/services/anioLectivo.service';
import type { AnioLectivoForm, AnioLectivoUpdate, AnioLectivoFilters } from '@/types/anioLectivo.types';

/**
 * Hook para gestionar años lectivos con React Query
 */
export const useAniosLectivos = (filters?: AnioLectivoFilters) => {
  const queryClient = useQueryClient();

  const {
    data: aniosLectivos,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['anios-lectivos', filters],
    queryFn: async () => {
      try {
        const response = await anioLectivoService.getAll(filters);
        console.log('✅ Años lectivos obtenidos:', response);
        return response;
      } catch (err: any) {
        console.error('❌ Error obteniendo años lectivos:', err);
        console.error('❌ Response:', err.response?.data);
        console.error('❌ Status:', err.response?.status);
        throw err;
      }
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const createMutation = useMutation({
    mutationFn: (data: AnioLectivoForm) => anioLectivoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anios-lectivos'] });
      toast.success('Año lectivo creado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al crear año lectivo';
      toast.error(message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: AnioLectivoUpdate }) =>
      anioLectivoService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['anios-lectivos'] });
      queryClient.invalidateQueries({ queryKey: ['anio-lectivo', variables.id] });
      toast.success('Año lectivo actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar año lectivo';
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => anioLectivoService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anios-lectivos'] });
      toast.success('Año lectivo eliminado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al eliminar año lectivo';
      toast.error(message);
    },
  });

  const activarMutation = useMutation({
    mutationFn: (id: string) => anioLectivoService.activar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anios-lectivos'] });
      queryClient.invalidateQueries({ queryKey: ['anio-lectivo', 'activo'] });
      toast.success('Año lectivo activado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al activar año lectivo';
      toast.error(message);
    },
  });

  const desactivarMutation = useMutation({
    mutationFn: (id: string) => anioLectivoService.desactivar(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anios-lectivos'] });
      queryClient.invalidateQueries({ queryKey: ['anio-lectivo', 'activo'] });
      toast.success('Año lectivo desactivado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al desactivar año lectivo';
      toast.error(message);
    },
  });

  return {
    aniosLectivos: aniosLectivos?.data || [],
    isLoading,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isActivando: activarMutation.isPending,
    isDesactivando: desactivarMutation.isPending,
    isError,
    error,
    refetch,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    delete: deleteMutation.mutate,
    activar: activarMutation.mutate,
    desactivar: desactivarMutation.mutate,
    createAsync: createMutation.mutateAsync,
    updateAsync: updateMutation.mutateAsync,
    deleteAsync: deleteMutation.mutateAsync,
    activarAsync: activarMutation.mutateAsync,
    desactivarAsync: desactivarMutation.mutateAsync,
  };
};

/**
 * Hook para obtener un año lectivo por ID
 */
export const useAnioLectivo = (id: string | undefined) => {
  const queryClient = useQueryClient();

  const {
    data: anioLectivo,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['anio-lectivo', id],
    queryFn: () => anioLectivoService.getById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const updateMutation = useMutation({
    mutationFn: (data: AnioLectivoUpdate) => anioLectivoService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anios-lectivos'] });
      queryClient.invalidateQueries({ queryKey: ['anio-lectivo', id] });
      toast.success('Año lectivo actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar año lectivo';
      toast.error(message);
    },
  });

  return {
    anioLectivo: anioLectivo?.data,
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
 * Hook para obtener el año lectivo activo
 */
export const useAnioLectivoActivo = () => {
  const {
    data: anioActivo,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['anio-lectivo', 'activo'],
    queryFn: () => anioLectivoService.getActivo(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    anioActivo: anioActivo?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};
