import { ForgotPasswordForm } from '@/components/forgot-password-form';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Sistema de Certificados
          </h1>
          <p className="text-muted-foreground">
            Recuperación de contraseña
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}


