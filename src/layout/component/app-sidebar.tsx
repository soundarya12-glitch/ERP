"use client"

import * as React from "react"
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  Users,       // Added icon
  ShieldCheck, // Added icon
  History      // Added icon
} from "lucide-react"

import { NavMain } from "@/shared/components/nav-main"
import { NavUser } from "@/shared/components/nav-user"
import { TeamSwitcher } from "@/shared/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/shared/components/ui/sidebar"
import type { NavMainItem } from "@/nav.types"

const data: {
  user: {
    name: string
    email: string
    avatar: string
  }
  teams: {
    name: string
    logo: React.ComponentType
    plan: string
  }[]
  navMain: NavMainItem[]
} = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      type: "item",
      title: "Dashboard",
      url: "/",
      icon: SquareTerminal,
    },
    {
      type: "item",
      title: "Users",
      url: "/users",
      icon: Users,
    },
    {
      type: "item",
      title: "Contacts",
      url: "/contacts",
      icon: Frame,
    },
    {
      type: "group",
      title: "User Management",
      icon: ShieldCheck,
      items: [
        {
          type: "item",
          title: "All Users",
          url: "/users",
          icon: Users,
        },
        {
          type: "item",
          title: "Roles & Permissions",
          url: "/roles",
          icon: ShieldCheck,
        },
        {
          type: "item",
          title: "Activity Logs",
          url: "/logs",
          icon: History,
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}