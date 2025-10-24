import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { estudiantesService } from '@/services/estudiantes.service';
import type { EstudianteForm, EstudianteFilters } from '@/types/estudiante.types';

/**
 * Hook para gestionar estudiantes con React Query
 */
export const useEstudiantes = (filters?: EstudianteFilters) => {
  const queryClient = useQueryClient();

  // Query para listar estudiantes con filtros
  const {
    data: estudiantes,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['estudiantes', filters],
    queryFn: () => estudiantesService.getAll(filters),
    staleTime: 1000 * 60 * 5, // 5 minutos
    retry: 1,
  });

  // Mutation para crear estudiante
  const createMutation = useMutation({
    mutationFn: (data: EstudianteForm) => estudiantesService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
      toast.success('Estudiante creado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al crear estudiante';
      toast.error(message);
    },
  });

  // Mutation para actualizar estudiante
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EstudianteForm> }) =>
      estudiantesService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
      queryClient.invalidateQueries({ queryKey: ['estudiante', variables.id] });
      toast.success('Estudiante actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar estudiante';
      toast.error(message);
    },
  });

  // Mutation para eliminar estudiante
  const deleteMutation = useMutation({
    mutationFn: (id: string) => estudiantesService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
      toast.success('Estudiante eliminado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al eliminar estudiante';
      toast.error(message);
    },
  });

  // Mutation para cambiar estado
  const changeEstadoMutation = useMutation({
    mutationFn: ({ id, estado }: { id: string; estado: 'ACTIVO' | 'INACTIVO' }) =>
      estudiantesService.changeEstado(id, estado),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
      queryClient.invalidateQueries({ queryKey: ['estudiante', variables.id] });
      toast.success('Estado actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al cambiar estado';
      toast.error(message);
    },
  });

  return {
    // Data
    estudiantes: estudiantes?.data || [],
    pagination: estudiantes?.pagination,

    // Loading states
    isLoading,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isChangingEstado: changeEstadoMutation.isPending,

    // Error states
    isError,
    error,

    // Actions
    refetch,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    delete: deleteMutation.mutate,
    changeEstado: changeEstadoMutation.mutate,

    // Async actions (returns promise)
    createAsync: createMutation.mutateAsync,
    updateAsync: updateMutation.mutateAsync,
    deleteAsync: deleteMutation.mutateAsync,
    changeEstadoAsync: changeEstadoMutation.mutateAsync,
  };
};

/**
 * Hook para obtener un estudiante por ID
 */
export const useEstudiante = (id: string | undefined) => {
  const queryClient = useQueryClient();

  const {
    data: estudiante,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['estudiante', id],
    queryFn: () => estudiantesService.getById(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  // Mutation para actualizar este estudiante específico
  const updateMutation = useMutation({
    mutationFn: (data: Partial<EstudianteForm>) => estudiantesService.update(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
      queryClient.invalidateQueries({ queryKey: ['estudiante', id] });
      toast.success('Estudiante actualizado exitosamente');
    },
    onError: (error: any) => {
      const message = error.response?.data?.error || 'Error al actualizar estudiante';
      toast.error(message);
    },
  });

  return {
    estudiante: estudiante?.data,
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
 * Hook para buscar estudiantes
 */
export const useSearchEstudiantes = (query: string, filters?: EstudianteFilters) => {
  const {
    data: results,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['estudiantes', 'search', query, filters],
    queryFn: () => estudiantesService.search(query, filters),
    enabled: query.length >= 2, // Solo buscar si hay al menos 2 caracteres
    staleTime: 1000 * 30, // 30 segundos
    retry: 1,
  });

  return {
    results: results?.data || [],
    pagination: results?.pagination,
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener estudiante con solicitudes
 */
export const useEstudianteWithSolicitudes = (id: string | undefined) => {
  const {
    data: estudiante,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['estudiante', id, 'solicitudes'],
    queryFn: () => estudiantesService.getWithSolicitudes(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    estudiante: estudiante?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};

/**
 * Hook para obtener estudiante con certificados
 */
export const useEstudianteWithCertificados = (id: string | undefined) => {
  const {
    data: estudiante,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['estudiante', id, 'certificados'],
    queryFn: () => estudiantesService.getWithCertificados(id!),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  return {
    estudiante: estudiante?.data,
    isLoading,
    isError,
    error,
    refetch,
  };
};
