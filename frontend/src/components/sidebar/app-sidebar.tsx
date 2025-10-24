"use client"

import * as React from "react"
import { useAuthStore } from "@/store/authStore"
import { NavMain } from "@/components/sidebar/nav-main"
import { NavProjects } from "@/components/sidebar/nav-projects"
import { NavUser } from "@/components/sidebar/nav-user"
import { TeamSwitcher } from "@/components/sidebar/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"

// Datos del sistema de certificados
const getNavData = (_user: any, hasRole: (role: string) => boolean) => ({
  teams: [
    {
      name: "Mi Institución",
      logo: "🏫",
      plan: "Premium",
    },
    {
      name: "Institución 2",
      logo: "🎓",
      plan: "Básico",
    },
    {
      name: "Institución 3",
      logo: "🏛️",
      plan: "Enterprise",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      emoji: "📊",
      isActive: true,
      items: [
        {
          title: "Resumen",
          url: "/dashboard",
          emoji: "📈",
        },
        {
          title: "Actividad Reciente",
          url: "/dashboard/activity",
          emoji: "⚡",
        },
        {
          title: "Estadísticas",
          url: "/dashboard/stats",
          emoji: "📉",
        },
      ],
    },
    {
      title: "Certificados",
      url: "/certificates",
      emoji: "🏆",
      items: [
        {
          title: "Listar Certificados",
          url: "/certificates",
          emoji: "📄",
        },
        {
          title: "Emitir Certificado",
          url: "/certificates/new",
          emoji: "➕",
        },
        {
          title: "Validar Certificado",
          url: "/certificates/validate",
          emoji: "✅",
        },
        {
          title: "Plantillas",
          url: "/certificates/templates",
          emoji: "📋",
        },
      ],
    },
    {
      title: "Estudiantes",
      url: "/estudiantes",
      emoji: "🎓",
      items: [
        {
          title: "Lista de Estudiantes",
          url: "/estudiantes",
          emoji: "👥",
        },
        {
          title: "Nuevo Estudiante",
          url: "/estudiantes/nuevo",
          emoji: "👤",
        },
        {
          title: "Importar Estudiantes",
          url: "/estudiantes/importar",
          emoji: "📥",
        },
      ],
    },
    {
      title: "Usuarios",
      url: "/users",
      emoji: "👨‍💼",
      items: [
        {
          title: "Lista de Usuarios",
          url: "/users",
          emoji: "👥",
        },
        {
          title: "Roles y Permisos",
          url: "/users/roles",
          emoji: "🔐",
        },
        {
          title: "Agregar Usuario",
          url: "/users/new",
          emoji: "➕",
        },
      ],
    },
    {
      title: "Reportes",
      url: "/reports",
      emoji: "📊",
      items: [
        {
          title: "Certificados Emitidos",
          url: "/reports/certificates",
          emoji: "🏆",
        },
        {
          title: "Por Institución",
          url: "/reports/institutions",
          emoji: "🏫",
        },
        {
          title: "Por Período",
          url: "/reports/period",
          emoji: "📅",
        },
      ],
    },
    {
      title: "Configuración",
      url: "/settings",
      emoji: "⚙️",
      items: [
        {
          title: "Institución",
          url: "/configuracion/institucion",
          emoji: "🏛️",
        },
        {
          title: "Años Lectivos",
          url: "/configuracion/anios-lectivos",
          emoji: "📅",
        },
        {
          title: "Grados",
          url: "/configuracion/grados",
          emoji: "🎓",
        },
        {
          title: "Áreas Curriculares",
          url: "/configuracion/areas-curriculares",
          emoji: "📚",
        },
        {
          title: "Currículo",
          url: "/configuracion/curriculo",
          emoji: "📖",
        },
        {
          title: "General",
          url: "/settings/general",
          emoji: "🔧",
        },
        {
          title: "Seguridad",
          url: "/settings/security",
          emoji: "🔒",
        },
        {
          title: "Notificaciones",
          url: "/settings/notifications",
          emoji: "🔔",
        },
      ],
    },
  ].filter(item => {
    // Filtrar rutas según roles
    if (item.title === "Usuarios" && !hasRole('ADMIN')) {
      return false;
    }
    return true;
  }),
  projects: [
    {
      name: "Certificados 2024",
      url: "/projects/2024",
      emoji: "📁",
    },
    {
      name: "Cursos Activos",
      url: "/projects/courses",
      emoji: "📚",
    },
    {
      name: "Estadísticas",
      url: "/projects/analytics",
      emoji: "📊",
    },
  ],
});

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useAuthStore();
  
  const hasRole = (role: string) => user?.roles?.includes(role) || false;
  
  const userData = {
    name: user?.nombres && user?.apellidos 
      ? `${user.nombres} ${user.apellidos}`.trim()
      : user?.username || "Usuario",
    email: user?.email || "usuario@ejemplo.com",
    avatar: "/avatars/default.jpg",
  };
  
  const navData = getNavData(user, hasRole);
  
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={navData.teams} />
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <NavMain items={navData.navMain} />
        <SidebarSeparator />
        <NavProjects projects={navData.projects} />
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

