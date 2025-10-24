import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { 
  authService, 
  type LoginCredentials, 
  type RegisterData, 
  type ForgotPasswordData, 
  type ResetPasswordData 
} from '@/services/auth.service';
import { toast } from 'sonner';

export const useAuth = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, token, isAuthenticated, login: setLogin, logout: setLogout } = useAuthStore();

  // Query para obtener el usuario actual
  const { data: currentUser, isLoading: isLoadingUser } = useQuery({
    queryKey: ['currentUser'],
    queryFn: authService.getCurrentUser,
    enabled: isAuthenticated && !!token,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutation para login
  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      setLogin(data.data.user, data.data.token);
      queryClient.setQueryData(['currentUser'], data.data.user);
      toast.success('Sesión iniciada correctamente');
      // Navegar directamente sin delay
      navigate('/dashboard', { replace: true });
    },
    onError: (error: any) => {
      console.error('Error en login:', error);
      const message = error.response?.data?.error || error.response?.data?.message || 'Error al iniciar sesión. Verifica tus credenciales';
      toast.error(message);
    },
  });

  // Mutation para registro
  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      setLogin(data.data.user, data.data.token);
      queryClient.setQueryData(['currentUser'], data.data.user);
      toast.success('Registro exitoso. Redirigiendo...');
      // Navegar directamente sin delay
      navigate('/dashboard', { replace: true });
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Error al registrar usuario';
      toast.error(message);
    },
  });

  // Mutation para logout
  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      setLogout();
      queryClient.clear();
      toast.success('Sesión cerrada correctamente');
      navigate('/login');
    },
    onError: () => {
      // Cerrar sesión localmente aunque falle en el servidor
      setLogout();
      queryClient.clear();
      navigate('/login');
    },
  });

  // Mutation para forgot password
  const forgotPasswordMutation = useMutation({
    mutationFn: authService.forgotPassword,
    onSuccess: (data) => {
      toast.success(data.message || 'Se ha enviado un correo para restablecer tu contraseña');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Error al solicitar restablecimiento de contraseña';
      toast.error(message);
    },
  });

  // Mutation para reset password
  const resetPasswordMutation = useMutation({
    mutationFn: authService.resetPassword,
    onSuccess: (data) => {
      toast.success(data.message || 'Contraseña restablecida correctamente');
      navigate('/login');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Error al restablecer contraseña';
      toast.error(message);
    },
  });

  const login = (credentials: LoginCredentials) => {
    loginMutation.mutate(credentials);
  };

  const register = (data: RegisterData) => {
    registerMutation.mutate(data);
  };

  const logout = () => {
    logoutMutation.mutate();
  };

  const forgotPassword = (data: ForgotPasswordData) => {
    forgotPasswordMutation.mutate(data);
  };

  const resetPassword = (data: ResetPasswordData) => {
    resetPasswordMutation.mutate(data);
  };

  const hasRole = (role: string): boolean => {
    return user?.roles?.includes(role) || false;
  };

  const hasPermission = (permission: string): boolean => {
    return user?.permissions?.includes(permission) || false;
  };

  const hasAnyRole = (roles: string[]): boolean => {
    return roles.some((role) => hasRole(role));
  };

  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some((permission) => hasPermission(permission));
  };

  return {
    user: currentUser || user,
    isAuthenticated,
    isLoading: isLoadingUser || loginMutation.isPending || registerMutation.isPending,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    hasRole,
    hasPermission,
    hasAnyRole,
    hasAnyPermission,
    loginMutation,
    registerMutation,
    logoutMutation,
    forgotPasswordMutation,
    resetPasswordMutation,
  };
};

