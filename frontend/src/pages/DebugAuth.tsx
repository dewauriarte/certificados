import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DebugAuth() {
  const { user, token, isAuthenticated, logout } = useAuthStore();

  const clearAll = () => {
    localStorage.clear();
    sessionStorage.clear();
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>🔍 Debug Auth</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Estado de Autenticación:</h3>
            <pre className="bg-muted p-4 rounded-lg overflow-auto">
              {JSON.stringify({ 
                isAuthenticated,
                hasUser: !!user,
                hasToken: !!token,
                user,
                tokenPreview: token ? `${token.substring(0, 20)}...` : null
              }, null, 2)}
            </pre>
          </div>

          <div>
            <h3 className="font-semibold mb-2">localStorage:</h3>
            <pre className="bg-muted p-4 rounded-lg overflow-auto">
              {JSON.stringify({
                token: localStorage.getItem('token') ? 'exists' : null,
                authStorage: localStorage.getItem('auth-storage') ? 'exists' : null,
              }, null, 2)}
            </pre>
          </div>

          <div className="flex gap-2">
            <Button onClick={clearAll} variant="destructive">
              🧹 Limpiar Todo y Ir a Login
            </Button>
            <Button onClick={logout} variant="outline">
              Logout
            </Button>
            <Button onClick={() => window.location.href = '/login'}>
              Ir a Login
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
