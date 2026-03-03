import type { LucideIcon } from "lucide-react"

export type NavItem = {
  type: "item"
  title: string
  url: string
  icon?: LucideIcon
}

export type NavGroup = {
  type: "group"
  title: string
  icon?: LucideIcon
  items: NavItem[]
}

export type NavMainItem = NavItem | NavGroup
