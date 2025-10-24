import { useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { toast } from "sonner"

interface OTPFormProps extends React.ComponentProps<typeof Card> {
  email?: string
  onVerify?: (code: string) => Promise<void>
  onResend?: () => Promise<void>
}

export function OTPForm({ email, onVerify, onResend, ...props }: OTPFormProps) {
  const [code, setCode] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (code.length !== 6) {
      toast.error("Por favor ingresa el código de 6 dígitos")
      return
    }

    setIsVerifying(true)
    try {
      if (onVerify) {
        await onVerify(code)
        toast.success("Código verificado correctamente")
      }
    } catch (error) {
      toast.error("Código inválido o expirado")
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResend = async () => {
    setIsResending(true)
    try {
      if (onResend) {
        await onResend()
        toast.success("Código reenviado correctamente")
        setCode("") // Limpiar el código anterior
      }
    } catch (error) {
      toast.error("Error al reenviar el código")
    } finally {
      setIsResending(false)
    }
  }

  return (
    <Card {...props}>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">Ingresa el código de verificación</CardTitle>
        <CardDescription>
          {email
            ? `Enviamos un código de 6 dígitos a ${email}`
            : "Te enviamos un código de 6 dígitos a tu correo electrónico"
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="otp" className="sr-only">
                Código de verificación
              </FieldLabel>
              <InputOTP
                maxLength={6}
                id="otp"
                value={code}
                onChange={setCode}
                disabled={isVerifying}
              >
                <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
              <FieldDescription className="text-center">
                Ingresa el código de 6 dígitos enviado a tu correo.
              </FieldDescription>
            </Field>
            <Button type="submit" disabled={isVerifying || code.length !== 6}>
              {isVerifying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verificando...
                </>
              ) : (
                "Verificar"
              )}
            </Button>
            <FieldDescription className="text-center">
              ¿No recibiste el código?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending}
                className="underline underline-offset-4 hover:text-primary disabled:opacity-50"
              >
                {isResending ? "Reenviando..." : "Reenviar"}
              </button>
            </FieldDescription>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
