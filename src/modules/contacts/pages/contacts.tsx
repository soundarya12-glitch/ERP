import { DataTableShell } from "@/shared/components/DataTableShell";
import { DataTableCore } from "@/shared/components/DataTableCore";
import { contactColumns } from "../components/ContactsColumns";
import { useContacts } from "../contacts.hooks";
import { useNavigate } from "@tanstack/react-router"

export default function ContactsPage() {
  const { data, isLoading, isError } = useContacts();
  const navigate = useNavigate();
  return (
    <div className="@container/main flex flex-1 flex-col gap-2 p-2 md:gap-6 md:p-6 lg:p-8">
      <DataTableShell
        addAction={{
          label: "Add Contact",
          to: "/contacts/new",
        }}
      >
        {isLoading ? (
          <div>Loading...</div>
        ) : isError ? (
          <div>Error loading contacts.</div>
        ) : (
          <DataTableCore 
          data={data ?? []} 
          columns={contactColumns} 
           onRowClick={(contact) =>
                navigate({
                to: "/contacts/$id/edit",
                params: { id: contact.id },
                })
            }
          />
        )}
      </DataTableShell>
    </div>
  );
}