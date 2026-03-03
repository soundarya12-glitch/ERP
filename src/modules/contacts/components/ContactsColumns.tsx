
import type { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/shared/components/ui/checkbox"
import { Badge } from "@/shared/components/ui/badge"
import type { Contact } from "../contacts.types"
import { useNavigate } from "@tanstack/react-router"
import { Button } from "@/shared/components/ui/button"
import { ArrowUpDown } from "lucide-react"


export const contactColumns: ColumnDef<Contact>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onClick={(e) => e.stopPropagation()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
      />
    ),
  },
  {
    accessorKey: "full_name",
    header: "Full Name",
    cell: ({ row }) => {
      // Use a button or link to make the cell clickable for editing
      const navigate = useNavigate();
      return (
        <button
          type="button"
          className="font-medium text-violet-600 hover:underline focus:outline-none"
          style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
          onClick={(e) => {
                e.stopPropagation()
                navigate({
                to: "/contacts/$id/edit",
                params: { id: row.original.id },
                })
            }}
        >
          {row.getValue("full_name")}
        </button>
      );
    },
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown />
        </Button>
      )
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge
        variant="outline"
        className={
          row.getValue("status") === "active"
            ? "border-violet-500 text-violet-400"
            : "text-muted-foreground"
        }
      >
        ● {row.getValue("status")}
      </Badge>
    ),
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => row.getValue("phone") || "—",
  },
  {
    accessorKey: "created_at",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
            Created On
          <ArrowUpDown />
        </Button>
      )
    },
    cell: ({ row }) =>
      new Date(row.getValue("created_at")).toLocaleDateString(),
  },
]
