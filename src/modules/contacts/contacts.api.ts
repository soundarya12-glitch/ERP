import api from "@/lib/axios";
import type { Contact } from "./contacts.types";

// List contacts (org-scoped)
export const fetchContacts = async (): Promise<Contact[]> => {
  const res = await api.get("contacts/");
  // Map backend fields to frontend Contact type
  return (res.data.results ?? []).map((c: any) => ({
    id: c.id,
    full_name: [c.first_name, c.last_name].filter(Boolean).join(" "),
    email: c.email,
    status: c.is_active ? "active" : "passive",
    phone: c.phone,
    created_at: c.created_at,
  }));
};

// Get contact details (org-scoped)
export const fetchContact = async (id: string): Promise<Contact> => {
  const res = await api.get(`contacts/${id}/`);
  return res.data;
};

// Create contact (org auto-attached)
export const createContact = async (data: Omit<Contact, "id" | "organization_id" | "created_at">): Promise<Contact> => {
  // status mapping
  data = {
    ...data,
    is_active: data.status === "active" ? true : false,
  } as any;
  const res = await api.post("contacts/", data);
  console.log("Created contact:", res.data);
  console.log("With data:", data);
  return res.data;
};

// Update contact (org-scoped)
export const updateContact = async (id: string, data: Partial<Omit<Contact, "id" | "organization_id" | "created_at">>): Promise<Contact> => {
  data = {
    ...data,
    is_active: data.status === "active" ? true : false,
  } as any;
  const res = await api.put(`contacts/${id}/`, data);
  return res.data;
};

// Delete contact (org-scoped)
export const deleteContact = async (id: string): Promise<void> => {
  await api.delete(`contacts/${id}/`);
};