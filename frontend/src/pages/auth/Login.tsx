import { LoginForm } from '@/components/login-form';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Sistema de Certificados
          </h1>
          <p className="text-muted-foreground">
            Gestión de certificados académicos
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}


