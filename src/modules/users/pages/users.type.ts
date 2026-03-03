
export interface User {
  is_active: any
  status: "active" | "passive"
  id: string
  email: string
  first_name: string
  last_name: string
  phone?: string
  is_owner: boolean
  is_employee: boolean
  organization?: {
    id: string;
    name: string;
    code: string;
  } | null;
  created_at?: string
}
