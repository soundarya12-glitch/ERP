import { DataTableShell } from "@/shared/components/DataTableShell";
import { DataTableCore } from "@/shared/components/DataTableCore";
import { userColumns } from "../compoents/usercolumns"; 
import { useUsers } from "../users.hooks";
import { useNavigate } from "@tanstack/react-router";
export default function UsersPage() {
  const { data, isLoading, isError } = useUsers();
  const navigate = useNavigate();
  return (
    <div className="@container/main flex flex-1 flex-col gap-2 p-2 md:gap-6 md:p-6 lg:p-8">
      <DataTableShell
        addAction={{
          label: "Add User",
          to: "/users/add",
        }}
      >
        {isLoading ? (
          <div>Loading</div>
        ) : isError ? (
          <div>Error loading users </div>
        ) : (
          <DataTableCore 
            data={data ?? []} 
            columns={userColumns} 
            onRowClick={(user) =>
              navigate({
                to: "/users/edit/$id",
                params: { id: String(user.id) },
              })
            }
          />
        )}
      </DataTableShell>
    </div>
  );
}