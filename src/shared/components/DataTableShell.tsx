import type { ReactNode } from "react"
import { Button } from "@/shared/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/shared/components/ui/tabs"
import { useNavigate } from "@tanstack/react-router"
import { Badge } from "@/shared/components/ui/badge"

type Tab = {
  value: string
  label: string
  badge?: number
}

type DataTableShellProps = {
  title?: string
  addAction?: {
    label: string
    to: string
  }
  tabs?: Tab[]
  children: ReactNode
}

export function DataTableShell({
  title,
  addAction,
  tabs,
  children,
}: DataTableShellProps) {
  const navigate = useNavigate()

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{title}</h1>
{/* <Button variant="outline" size="sm">
            <IconPlus />
            <span className="hidden lg:inline">Add Section</span>
          </Button> */}
        {addAction && (
          <Button
             size="sm"
            onClick={() => navigate({ to: addAction.to })}
          >
            + {addAction.label}
          </Button>
        )}
      </div>

      {/* Tabs */}
      {tabs && (
        <Tabs defaultValue={tabs[0].value}>
          <TabsList>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
                {tab.badge !== undefined && (
                  <Badge variant="secondary" className="ml-2">
                    {tab.badge}
                  </Badge>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      {/* Table */}
      {children}
    </div>
  )
}
