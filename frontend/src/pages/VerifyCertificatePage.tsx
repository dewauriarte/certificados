import { useState } from 'react';
import { Search, Shield, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Página pública de verificación de certificados
 * Similar a https://certificado.minedu.gob.pe/
 * 
 * Permite a usuarios anónimos verificar la autenticidad de certificados
 * sin necesidad de autenticación
 */
export const VerifyCertificatePage = () => {
  const [codigoVirtual, setCodigoVirtual] = useState('');
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleVerify = async () => {
    if (!codigoVirtual.trim()) return;

    setSearching(true);
    try {
      // TODO: Implementar llamada al API público de verificación
      // const response = await api.get(`/api/public/verify/${codigoVirtual}`);
      
      // Simulación
      setTimeout(() => {
        setResult({
          found: true,
          estudiante: 'Juan Pérez García',
          dni: '12345678',
          fechaEmision: '2024-01-15',
          grados: ['1° Grado', '2° Grado', '3° Grado'],
        });
        setSearching(false);
      }, 1000);
    } catch (error) {
      setResult({ found: false });
      setSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Sistema de Certificados
                </h1>
                <p className="text-sm text-gray-500">Verificación Pública</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" asChild>
                <a href="/login">Iniciar Sesión</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Verifica tu Certificado
          </h2>
          <p className="text-gray-600">
            Ingresa el código virtual de tu certificado para verificar su autenticidad
          </p>
        </div>

        {/* Search Box */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Búsqueda de Certificado</CardTitle>
            <CardDescription>
              El código virtual se encuentra en la parte superior de tu certificado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                placeholder="Ej: CERT-2024-12345"
                value={codigoVirtual}
                onChange={(e) => setCodigoVirtual(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleVerify()}
                className="flex-1"
              />
              <Button 
                onClick={handleVerify} 
                disabled={searching || !codigoVirtual.trim()}
              >
                <Search className="h-4 w-4 mr-2" />
                {searching ? 'Buscando...' : 'Verificar'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <Card className={result.found ? 'border-green-500' : 'border-red-500'}>
            <CardHeader>
              <div className="flex items-center gap-2">
                {result.found ? (
                  <>
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <CardTitle className="text-green-700">
                      Certificado Válido
                    </CardTitle>
                  </>
                ) : (
                  <>
                    <XCircle className="h-6 w-6 text-red-600" />
                    <CardTitle className="text-red-700">
                      Certificado No Encontrado
                    </CardTitle>
                  </>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {result.found ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Estudiante</p>
                      <p className="font-semibold">{result.estudiante}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">DNI</p>
                      <p className="font-semibold">{result.dni}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Fecha de Emisión</p>
                      <p className="font-semibold">{result.fechaEmision}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Grados Completados</p>
                      <p className="font-semibold">{result.grados.join(', ')}</p>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-green-50 rounded-md">
                    <p className="text-sm text-green-800">
                      ✓ Este certificado es válido y ha sido emitido oficialmente
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-red-50 rounded-md">
                  <p className="text-sm text-red-800">
                    No se encontró ningún certificado con el código proporcionado. 
                    Por favor verifica el código e intenta nuevamente.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Info Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Verificación Gratuita</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Cualquier persona puede verificar la autenticidad de un certificado sin necesidad de registro
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Seguridad Garantizada</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Todos los certificados son verificados contra nuestra base de datos oficial
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Acceso 24/7</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                El sistema de verificación está disponible las 24 horas del día, todos los días
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p>© 2024 Sistema de Certificados. Todos los derechos reservados.</p>
            <p className="mt-2">
              Para consultas administrativas, por favor{' '}
              <a href="/login" className="text-blue-600 hover:underline">
                inicie sesión
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VerifyCertificatePage;
