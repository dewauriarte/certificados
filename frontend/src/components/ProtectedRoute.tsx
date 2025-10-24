import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  requiredPermissions?: string[];
}

/**
 * ProtectedRoute - Componente para proteger rutas que requieren autenticación
 * 
 * Características:
 * - Redirige a /login si el usuario no está autenticado
 * - Opcionalmente verifica roles específicos
 * - Opcionalmente verifica permisos específicos
 * - Preserva la ruta de destino para redirección posterior al login
 */
export const ProtectedRoute = ({ 
  children, 
  requiredRoles = [], 
  requiredPermissions = [] 
}: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  // Si no está autenticado, redirigir a login
  if (!isAuthenticated || !user) {
    // Guardar la ubicación a la que intentaba acceder
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Verificar roles si se requieren
  if (requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some(role => 
      user.roles?.includes(role)
    );

    if (!hasRequiredRole) {
      // No tiene el rol requerido, redirigir a dashboard con mensaje
      return (
        <Navigate 
          to="/dashboard" 
          state={{ 
            error: 'No tienes permisos para acceder a esta sección',
            requiredRoles 
          }} 
          replace 
        />
      );
    }
  }

  // Verificar permisos si se requieren
  if (requiredPermissions.length > 0) {
    const hasRequiredPermissions = requiredPermissions.every(permission => 
      user.permissions?.includes(permission)
    );

    if (!hasRequiredPermissions) {
      // No tiene los permisos requeridos, redirigir a dashboard con mensaje
      return (
        <Navigate 
          to="/dashboard" 
          state={{ 
            error: 'No tienes los permisos necesarios para acceder a esta sección',
            requiredPermissions 
          }} 
          replace 
        />
      );
    }
  }

  // Usuario autenticado y con permisos adecuados
  return <>{children}</>;
};

export default ProtectedRoute;
