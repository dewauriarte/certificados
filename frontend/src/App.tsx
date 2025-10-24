import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import DashboardPage from '@/pages/DashboardPage'
import CertificatesPage from '@/pages/CertificatesPage'
import VerifyCertificatePage from '@/pages/VerifyCertificatePage'
import DebugAuth from '@/pages/DebugAuth'
import { Login, Register, ForgotPassword, VerifyOTP } from '@/pages/auth'
import EstudiantesPage from '@/pages/estudiantes/EstudiantesPage'
import EstudianteDetailPage from '@/pages/estudiantes/EstudianteDetailPage'
import EstudianteCreatePage from '@/pages/estudiantes/EstudianteCreatePage'
import EstudianteEditPage from '@/pages/estudiantes/EstudianteEditPage'
import ConfiguracionInstitucionPage from '@/pages/configuracion/ConfiguracionInstitucionPage'
import AniosLectivosPage from '@/pages/configuracion/AniosLectivosPage'
import GradosPage from '@/pages/configuracion/GradosPage'
import AreasCurricularesPage from '@/pages/configuracion/AreasCurricularesPage'
import CurriculoPage from '@/pages/configuracion/CurriculoPage'
import { Toaster } from '@/components/ui/sonner'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { PublicRoute } from '@/components/PublicRoute'

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes - Accesibles sin autenticación (como certificado.minedu.gob.pe) */}
        <Route 
          path="/" 
          element={
            <PublicRoute>
              <VerifyCertificatePage />
            </PublicRoute>
          } 
        />
        <Route 
          path="/verify" 
          element={
            <PublicRoute>
              <VerifyCertificatePage />
            </PublicRoute>
          } 
        />
        
        {/* Debug Route - Para depuración */}
        <Route path="/debug" element={<DebugAuth />} />
        
        {/* Auth Routes - Redirigen a dashboard si ya está autenticado */}
        <Route 
          path="/login" 
          element={
            <PublicRoute redirectIfAuthenticated>
              <Login />
            </PublicRoute>
          } 
        />
        <Route 
          path="/register" 
          element={
            <PublicRoute redirectIfAuthenticated>
              <Register />
            </PublicRoute>
          } 
        />
        <Route 
          path="/forgot-password" 
          element={
            <PublicRoute redirectIfAuthenticated>
              <ForgotPassword />
            </PublicRoute>
          } 
        />
        <Route 
          path="/verify-otp" 
          element={
            <PublicRoute redirectIfAuthenticated>
              <VerifyOTP />
            </PublicRoute>
          } 
        />

        {/* Protected Routes - Requieren autenticación */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/dashboard/*" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/certificates" 
          element={
            <ProtectedRoute>
              <CertificatesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/certificates/*" 
          element={
            <ProtectedRoute>
              <CertificatesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/estudiantes" 
          element={
            <ProtectedRoute>
              <EstudiantesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/estudiantes/nuevo" 
          element={
            <ProtectedRoute>
              <EstudianteCreatePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/estudiantes/:id" 
          element={
            <ProtectedRoute>
              <EstudianteDetailPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/estudiantes/:id/editar" 
          element={
            <ProtectedRoute>
              <EstudianteEditPage />
            </ProtectedRoute>
          } 
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users/*"
          element={
            <ProtectedRoute requiredRoles={['ADMIN']}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/reports" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/reports/*" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route
          path="/configuracion/institucion"
          element={
            <ProtectedRoute>
              <ConfiguracionInstitucionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracion/anios-lectivos"
          element={
            <ProtectedRoute>
              <AniosLectivosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracion/grados"
          element={
            <ProtectedRoute>
              <GradosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracion/areas-curriculares"
          element={
            <ProtectedRoute>
              <AreasCurricularesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/configuracion/curriculo"
          element={
            <ProtectedRoute>
              <CurriculoPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings/*"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Toaster />
    </Router>
  )
}

export default App
