
import { ArrowUpDown } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import type { ColumnDef } from "@tanstack/react-table";
import type { User } from "../pages/users.type";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { cn } from "@/lib/utils";

export const userColumns: ColumnDef<User>[] = [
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
    accessorKey: "first_name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="px-0 hover:bg-transparent"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        First Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const navigate = useNavigate();
      return (
        <button
          type="button"
          className="font-medium text-violet-600 hover:underline focus:outline-none"
          onClick={(e) => {
            e.stopPropagation();
            navigate({ to: "/users/edit/$id", params: { id: String(row.original.id) } });
          }}
        >
          {row.getValue("first_name")}
        </button>
      );
    },
  },
  { accessorKey: "last_name", header: "Last Name" },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="px-0 hover:bg-transparent"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Email
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "phone",
    header: "Phone",
    cell: ({ row }) => row.getValue("phone") || "-",
  },
  
   {
      accessorKey: "is_active",
      header: "Status",
      cell: ({ row }) => (
       <Badge 
        variant="outline" 
        className={cn(
          "font-normal", 
          row.original.is_active 
            ? "border-violet-500 text-violet-600 " 
            : "text-muted-foreground opacity-90"
        )}
      >
        ● {row.original.is_active ? "Active" : "Passive"}
      </Badge>
    ),
  },
  
  {
    header: "Owner",
    cell: ({ row }) => (
      <Badge 
        variant="outline" 
        className={cn(
          "font-normal", 
          row.original.is_owner 
            ? "border-violet-500 text-violet-600 " 
            : "text-muted-foreground opacity-90"
        )}
      >
        ● {row.original.is_owner ? "owner" : "Not an Owner"}
      </Badge>
    ),
  },
  
  {
    header: "Employee",
    cell: ({ row }) => (
      <Badge 
        variant="outline" 
        className={cn(
          "font-normal", 
          row.original.is_employee ? "border-violet-500 text-violet-600 " : "text-muted-foreground opacity-90"
        )}
      >
        ● {row.original.is_employee ? "employee" : "Not an Employee"}
      </Badge>
    ),
  },
  
];