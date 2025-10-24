"use client"

import * as React from "react"
import {
  FileCheck,
  GraduationCap,
  Home,
  Settings,
  Users,
  Search,
  Building2,
  BarChart3,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const navigate = useNavigate()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false)
    command()
  }, [])

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start rounded-md bg-muted/50 text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Buscar...</span>
        <span className="inline-flex lg:hidden">Buscar...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Buscar comandos o navegar..." />
        <CommandList>
          <CommandEmpty>No se encontraron resultados.</CommandEmpty>
          <CommandGroup heading="Navegación Principal">
            <CommandItem
              onSelect={() => runCommand(() => navigate("/dashboard"))}
            >
              <Home className="mr-2 h-4 w-4" />
              <span>Dashboard</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/certificates"))}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              <span>Certificados</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/students"))}
            >
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>Estudiantes</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/users"))}
            >
              <Users className="mr-2 h-4 w-4" />
              <span>Usuarios</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Certificados">
            <CommandItem
              onSelect={() => runCommand(() => navigate("/certificates"))}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              <span>Listar Certificados</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/certificates/new"))}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              <span>Emitir Certificado</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/certificates/validate"))}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              <span>Validar Certificado</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/certificates/templates"))}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              <span>Plantillas</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Estudiantes">
            <CommandItem
              onSelect={() => runCommand(() => navigate("/students"))}
            >
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>Lista de Estudiantes</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/students/new"))}
            >
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>Agregar Estudiante</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/students/import"))}
            >
              <GraduationCap className="mr-2 h-4 w-4" />
              <span>Importar Estudiantes</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Configuración">
            <CommandItem
              onSelect={() => runCommand(() => navigate("/settings/general"))}
            >
              <Settings className="mr-2 h-4 w-4" />
              <span>General</span>
              <CommandShortcut>⌘G</CommandShortcut>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/settings/institution"))}
            >
              <Building2 className="mr-2 h-4 w-4" />
              <span>Institución</span>
            </CommandItem>
            <CommandItem
              onSelect={() => runCommand(() => navigate("/reports"))}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              <span>Reportes</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

