interface PublicRouteProps {
  children: React.ReactNode;
  redirectIfAuthenticated?: boolean;
  redirectTo?: string;
}

/**
 * PublicRoute - Componente para rutas públicas accesibles sin autenticación
 * 
 * Similar a https://certificado.minedu.gob.pe/ donde usuarios anónimos pueden:
 * - Verificar certificados sin necesidad de login
 * - Acceder a información pública
 * - Buscar y consultar datos públicos
 * 
 * Características:
 * - Permite acceso sin autenticación por defecto
 * - La navegación después de login/register la maneja useAuth
 * - Útil para páginas de verificación de certificados, consultas públicas, etc.
 */
export const PublicRoute = ({ 
  children
}: PublicRouteProps) => {
  // Simplemente mostrar el contenido - la navegación la maneja useAuth
  return <>{children}</>;
};

export default PublicRoute;
