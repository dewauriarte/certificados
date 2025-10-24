import { SignupForm } from '@/components/signup-form';

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Sistema de Certificados
          </h1>
          <p className="text-muted-foreground">
            Crea tu cuenta para acceder al sistema
          </p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}


