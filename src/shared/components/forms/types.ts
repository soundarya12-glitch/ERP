export type FormFieldType =
  | "text"
  | "email"
  | "phone"
  | "textarea"
  | "select"
  | "checkbox"

export type FormField = {
  name: string
  label: string
  type: FormFieldType
  placeholder?: string
  required?: boolean
  options?: { label: string; value: string }[]
}
