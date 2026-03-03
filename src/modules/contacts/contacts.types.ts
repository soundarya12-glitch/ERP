export type Contact = {
  id: string
  first_name: string
  last_name: string
  email: string
  status: "active" | "passive"
  phone?: string
  created_at: string
}