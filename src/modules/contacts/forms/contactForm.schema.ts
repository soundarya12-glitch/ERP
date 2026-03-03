
import type { FormField } from "@/shared/components/forms/types";
import { z } from "zod"

export const contactFormZodSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.email("Invalid email address").optional(),
  phone: z.string().optional(),
  company_name: z.string().optional(),
  address: z.string().optional(),
  status: z.enum(["active", "passive"]),
});

export type ContactFormValues = z.infer<typeof contactFormZodSchema>;

export const contactFormSchema: FormField[] = [
  {
    name: "first_name",
    label: "First Name",
    type: "text",
    required: true,
    placeholder: "John",
  },
  {
    name: "last_name",
    label: "Last Name",
    type: "text",
    required: true,
    placeholder: "Doe",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "john@example.com",
  },
  {
    name: "phone",
    label: "Phone",
    type: "phone",
  },
  {
    name: "company_name",
    label: "Company Name",
    type: "text",
  },
  {
    name: "address",
    label: "Address",
    type: "textarea",
  },
  {
    name: "status",
    label: "Status",
    type: "select",
    options: [
      { label: "Active", value: "active" },
      { label: "Passive", value: "passive" },
    ],
  },
]
