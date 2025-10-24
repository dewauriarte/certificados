import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { gradoService } from '@/services/grado.service';
import type { GradoForm, GradoUpdate, GradoFilters } from '@/types/grado.types';

/**
 * Hook para gestionar grados con React Query
 */
export const useGrados = (filters?: GradoFilters) => {
  const queryClient = useQueryClient();

  const {
    data: grados,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['grados', filters],
    queryFn: async () => {
      try {
        const response = await gradoService.getAll(filters);
        console.log('✅ Grados obtenidos:', response);
        return response;
      } catch (err: any) {
        console.error('❌ Error obteniendo grados:', err);
        console.error('❌ Response:', err.response?.data);
        console.error('❌ Status:', err.response?.status);
        throw err;
      }
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const createMutation = useMutation({
    mutationFn: (data: GradoForm) => gradoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['grados'] });
      toast.success('Grado creado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al crear grado';
      toast.error(message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: GradoUpdate }) =>
      gradoService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['grados'] });
      queryClient.invalidateQueries({ queryKey: ['grado', variables.id] });
      toast.success('Grado actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar grado';
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => gradoService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['grados'] });
      toast.success('Grado eliminado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al eliminar grado';
      toast.error(message);
    },
  });

  const toggleActivoMutation = useMutation({
    mutationFn: (id: string) => gradoService.toggleActivo(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['grados'] });
      queryClient.invalidateQueries({ queryKey: ['grado', id] });
      toast.success('Estado del grado actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al cambiar estado del grado';
      toast.error(message);
    },
  });

  return {
    grados: grados?.data || [],
    isLoading,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isTogglingActivo: toggleActivoMutation.isPending,
    isError,
    error,
    refetch,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    delete: deleteMutation.mutate,
    toggleActivo: toggleActivoMutation.mutate,
    createAsync: createMutation.mutateAsync,
    updateAsync: updateMutation.mutateAsync,
    deleteAsync: deleteMutation.mutateAsync,
    toggleActivoAsync: toggleActivoMutation.mutateAsync,
  };
};

/**
 * Hook para obtener un grado por ID
 */
export const useGrado = (id: string | undefined) => {
  const queryClient = useQueryClient();

  const {
    data: grado,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['grado', id],
    queryFn: () => gradoService.getById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const updateMutation = useMutation({
    mutationFn: (data: GradoUpdate) => gradoService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['grados'] });
      queryClient.invalidateQueries({ queryKey: ['grado', id] });
      toast.success('Grado actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar grado';
      toast.error(message);
    },
  });

  return {
    grado: grado?.data,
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
 * Hook para obtener grados activos
 */
export const useGradosActivos = () => {
  const {
    data: grados,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['grados', 'activos'],
    queryFn: () => gradoService.getActivos(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    grados: grados?.data || [],
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener grados por nivel educativo
 */
export const useGradosByNivel = (nivelId: string | undefined, includeInactivos?: boolean) => {
  const {
    data: grados,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['grados', 'nivel', nivelId, includeInactivos],
    queryFn: () => gradoService.getByNivel(nivelId!, includeInactivos),
    enabled: !!nivelId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    grados: grados?.data || [],
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener grado con currículo
 */
export const useGradoWithCurriculo = (id: string | undefined, anioLectivoId?: string) => {
  const {
    data: grado,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['grado', id, 'curriculo', anioLectivoId],
    queryFn: () => gradoService.getWithCurriculo(id!, anioLectivoId),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    grado: grado?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};
