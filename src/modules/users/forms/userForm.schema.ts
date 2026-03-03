import type { FormField } from "@/shared/components/forms/types";
import { z } from "zod";

export const userFormZodSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required and must be at least 10 digits"),
  is_owner: z.boolean().optional(),
  is_employee: z.boolean().optional(),
  status: z.enum(["active", "passive"]),
  password: z.string().min(8).optional().or(z.literal("")),
  

});


export type UserFormValues = z.infer<typeof userFormZodSchema>;

export const userFormSchema: FormField[] = [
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
    required: true,
    placeholder: "john@example.com",
  },
  {
    name: "phone",
    label: "Phone",
    type: "phone",
  },
   
  
  {
    name: "is_owner",
    label: "Owner",
    type: "checkbox",
  },
  {
    name: "is_employee",
    label: "Employee",
    type: "checkbox",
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
 
  
];
