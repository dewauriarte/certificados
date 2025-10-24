import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { areaCurricularService } from '@/services/areaCurricular.service';
import type { AreaCurricularForm, AreaCurricularUpdate, AreaCurricularFilters } from '@/types/areaCurricular.types';

/**
 * Hook para gestionar áreas curriculares con React Query
 */
export const useAreasCurriculares = (filters?: AreaCurricularFilters) => {
  const queryClient = useQueryClient();

  const {
    data: areas,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['areas-curriculares', filters],
    queryFn: async () => {
      try {
        const response = await areaCurricularService.getAll(filters);
        console.log('✅ Áreas curriculares obtenidas:', response);
        return response;
      } catch (err: any) {
        console.error('❌ Error obteniendo áreas curriculares:', err);
        console.error('❌ Response:', err.response?.data);
        console.error('❌ Status:', err.response?.status);
        throw err;
      }
    },
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const createMutation = useMutation({
    mutationFn: (data: AreaCurricularForm) => areaCurricularService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas-curriculares'] });
      toast.success('Área curricular creada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al crear área curricular';
      toast.error(message);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: AreaCurricularUpdate }) =>
      areaCurricularService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['areas-curriculares'] });
      queryClient.invalidateQueries({ queryKey: ['area-curricular', variables.id] });
      toast.success('Área curricular actualizada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar área curricular';
      toast.error(message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => areaCurricularService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas-curriculares'] });
      toast.success('Área curricular eliminada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al eliminar área curricular';
      toast.error(message);
    },
  });

  const marcarTransversalMutation = useMutation({
    mutationFn: ({ id, esTransversal }: { id: string; esTransversal: boolean }) =>
      areaCurricularService.marcarTransversal(id, esTransversal),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['areas-curriculares'] });
      queryClient.invalidateQueries({ queryKey: ['area-curricular', variables.id] });
      toast.success(
        variables.esTransversal 
          ? 'Área marcada como transversal' 
          : 'Área desmarcada como transversal'
      );
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al marcar como transversal';
      toast.error(message);
    },
  });

  const toggleActivoMutation = useMutation({
    mutationFn: (id: string) => areaCurricularService.toggleActivo(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['areas-curriculares'] });
      queryClient.invalidateQueries({ queryKey: ['area-curricular', id] });
      toast.success('Estado del área actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al cambiar estado del área';
      toast.error(message);
    },
  });

  return {
    areas: areas?.data || [],
    isLoading,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isMarcandoTransversal: marcarTransversalMutation.isPending,
    isTogglingActivo: toggleActivoMutation.isPending,
    isError,
    error,
    refetch,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    delete: deleteMutation.mutate,
    marcarTransversal: marcarTransversalMutation.mutate,
    toggleActivo: toggleActivoMutation.mutate,
    createAsync: createMutation.mutateAsync,
    updateAsync: updateMutation.mutateAsync,
    deleteAsync: deleteMutation.mutateAsync,
    marcarTransversalAsync: marcarTransversalMutation.mutateAsync,
    toggleActivoAsync: toggleActivoMutation.mutateAsync,
  };
};

/**
 * Hook para obtener un área curricular por ID
 */
export const useAreaCurricular = (id: string | undefined) => {
  const queryClient = useQueryClient();

  const {
    data: area,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['area-curricular', id],
    queryFn: () => areaCurricularService.getById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const updateMutation = useMutation({
    mutationFn: (data: AreaCurricularUpdate) => areaCurricularService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['areas-curriculares'] });
      queryClient.invalidateQueries({ queryKey: ['area-curricular', id] });
      toast.success('Área curricular actualizada exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar área curricular';
      toast.error(message);
    },
  });

  return {
    area: area?.data,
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
 * Hook para obtener áreas curriculares activas
 */
export const useAreasCurricularesActivas = () => {
  const {
    data: areas,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['areas-curriculares', 'activas'],
    queryFn: () => areaCurricularService.getActivas(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    areas: areas?.data || [],
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener competencias transversales
 */
export const useCompetenciasTransversales = (activo: boolean = true) => {
  const {
    data: areas,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['areas-curriculares', 'transversales', activo],
    queryFn: () => areaCurricularService.getTransversales(activo),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    areas: areas?.data || [],
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener áreas NO transversales
 */
export const useAreasNoTransversales = (activo: boolean = true) => {
  const {
    data: areas,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['areas-curriculares', 'no-transversales', activo],
    queryFn: () => areaCurricularService.getNoTransversales(activo),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    areas: areas?.data || [],
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener área curricular con currículo
 */
export const useAreaCurricularWithCurriculo = (id: string | undefined, anioLectivoId?: string) => {
  const {
    data: area,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['area-curricular', id, 'curriculo', anioLectivoId],
    queryFn: () => areaCurricularService.getWithCurriculo(id!, anioLectivoId),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    area: area?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};
