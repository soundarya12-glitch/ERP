import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchUsers,
  fetchUser,
  createUser,
  updateUser,

} from "./users.api";
import type { User } from "./pages/users.type";
export function useUser(id: string) {
  return useQuery<User>({
    queryKey: ["user", id],
    queryFn: () => fetchUser(id),
    enabled: !!id,
  });
}
export function useUsers() { 
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
}
export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updateUser(id, data),
  
    onSuccess: (_, variables) => {
     
      queryClient.invalidateQueries({ queryKey: ["users"] });
      
      queryClient.invalidateQueries({ queryKey: ["user", variables.id] });
      
   
    },
  });
}
export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => updateUser(id, { is_active: false }), 
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
     
    },
  });
}