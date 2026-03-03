import api from "@/lib/axios";
// ✅ list
export const fetchUsers = async () => {
  const res = await api.get("auth/users/"); 
  return res.data.results; // 🔑 results array for table
};
// ✅ single user
export const fetchUser = async (id: string) => {
  const res = await api.get(`auth/users/${id}/`);
  return res.data;
};
// ✅ create
export const createUser = async (data: any) => {
  const res = await api.post("auth/users/", data);
  return res.data;
};
// ✅ update
export const updateUser = async (id: string, data: any) => { 
  const res = await api.patch(`auth/users/${id}/`, data); 
  return res.data;
};
// ✅ delete
export const deleteUser = async (id: string) => {
  const res = await api.delete(`auth/users/${id}/`);
  return res.data;
};
