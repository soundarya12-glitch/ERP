
import { DynamicForm } from "@/shared/components/forms/DynamicForm"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  contactFormSchema,
  contactFormZodSchema, 
  type ContactFormValues,
} from "../forms/contactForm.schema"
import { useCreateContact } from "../contacts.hooks"
import { toast } from "sonner"
import { useNavigate } from "@tanstack/react-router"


export default function CreateContactPage() {
  const navigate = useNavigate()
  const createContact = useCreateContact()
  const defaultValues: ContactFormValues = {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    company_name: "",
    address: "",
    status: "active",
  }
  const handleSubmit = async (data: ContactFormValues) => {
    // Map form fields to API shape if needed
    const payload = {
      ...data,
      email: data.email ?? "",
      phone: data.phone ?? "",
      company_name: data.company_name ?? "",
      address: data.address ?? "",
    }
    try {
      await createContact.mutateAsync(payload)
      toast.success("Contact created successfully!")
      navigate({ to: "/contacts" })
    } catch (error: any) {
      toast.error(error?.message || "Failed to create contact.")
    }
  }

  return (
    <div className="@container/main flex flex-1 flex-col gap-2 p-2 md:gap-6 md:p-6 lg:p-8">
      <h1 className="text-xl font-semibold mb-4">Create Contact</h1>

      <DynamicForm<ContactFormValues>
        schema={contactFormSchema}
        resolver={zodResolver(contactFormZodSchema)}
        onSubmit={handleSubmit}
        defaultValues={defaultValues}
        submitLabel="Create Contact"
      />
    </div>
  )
}
