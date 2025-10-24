import { useSearchParams, useNavigate } from 'react-router-dom';
import { OTPForm } from '@/components/otp-form';

export default function VerifyOTP() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const email = searchParams.get('email') || undefined;

  const handleVerify = async (code: string) => {
    // Aquí implementarás la lógica de verificación con el backend
    console.log('Verificando código:', code);
    // Simulación de verificación exitosa
    await new Promise(resolve => setTimeout(resolve, 1000));
    navigate('/dashboard');
  };

  const handleResend = async () => {
    // Aquí implementarás la lógica para reenviar el código
    console.log('Reenviando código a:', email);
    // Simulación de reenvío exitoso
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Sistema de Certificados
          </h1>
          <p className="text-muted-foreground">
            Verificación de seguridad
          </p>
        </div>
        <OTPForm
          email={email}
          onVerify={handleVerify}
          onResend={handleResend}
        />
      </div>
    </div>
  );
}
