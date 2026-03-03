import { DynamicForm } from "@/shared/components/forms/DynamicForm"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  contactFormSchema,
  contactFormZodSchema,
  type ContactFormValues,
} from "../forms/contactForm.schema"
import { useUpdateContact, useContact } from "../contacts.hooks"
import { toast } from "sonner"
import { useNavigate, useParams } from "@tanstack/react-router"

export default function EditContactPage() {
  const navigate = useNavigate()
  const params = useParams({ strict: false })
  const contactId = params.id as string
 
  const { data: contact, isLoading, isError } = useContact(contactId)
  const defaultValues: ContactFormValues = {
    first_name: contact?.first_name || "",
    last_name: contact?.last_name || "",
    email: contact?.email || "",
    phone: contact?.phone || "",
    company_name: (contact as any)?.company_name || "",
    address: (contact as any)?.address || "",
    status: contact?.status ? "active" : "passive",
  }
  const updateContact = useUpdateContact()
  
  const handleSubmit = async (data: ContactFormValues) => {
    try {
      await updateContact.mutateAsync({
        id: contactId,
        data,
      })

      toast.success("Contact updated successfully!")
      navigate({ to: "/contacts" })
    } catch (error: any) {
      toast.error(error?.message || "Failed to update contact.")
    }
  }

  if (isLoading) return <div>Loading...</div>
  if (isError || !contact) return <div>Contact not found.</div>

  return (
    <div className="@container/main flex flex-1 flex-col gap-2 p-2 md:gap-6 md:p-6 lg:p-8">
      <h1 className="text-xl font-semibold mb-4">Edit Contact</h1>

      <DynamicForm<ContactFormValues>
        key={contactId}                /* 🔑 forces clean remount */
        schema={contactFormSchema}
        resolver={zodResolver(contactFormZodSchema)}
        defaultValues={defaultValues}        /* ✅ direct, no state */
        onSubmit={handleSubmit}
        submitLabel="Update Contact"
      />
    </div>
  )
}
