
import { useParams, useNavigate } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { DynamicForm } from "@/shared/components/forms/DynamicForm";
import { useUser, useUpdateUser } from "../users.hooks";
import { userFormSchema, userFormZodSchema, type UserFormValues } from "../forms/userForm.schema";

export default function EditUserPage() {
  const navigate = useNavigate();
  const { id } = useParams({ strict: false });
  const { data: user, isLoading, isError } = useUser(id as string);
  const updateUser = useUpdateUser();

  if (isLoading) return <div className="p-6 text-white">Fetching user record...</div>;
  if (isError || !user) return <div className="p-6 text-red-500">Error: User record not found.</div>;

  // Formatting initial values for the form
  const defaultValues: UserFormValues = {
    first_name: user.first_name ?? "",
    last_name: user.last_name ?? "",
    email: user.email ?? "",
    phone: user.phone ?? "",
    password: "", // Kept empty for security during edit
    is_owner: !!user.is_owner,
    is_employee: !!user.is_employee,
    status: user.is_active ? "active" : "passive",
  };

  const handleSubmit = async (values: UserFormValues) => {
    try {
      const { password, status, ...rest } = values;
      
      const payload: any = {
        ...rest,
        is_active: status === "active",
        // Map the organization link using the existing user context
        organization: (user as any).organization_id || (user.organization as any)?.id || null,
      };

      // Only include password if it was modified
      if (password?.trim()) {
        payload.password = password;
      }

      await updateUser.mutateAsync({ id: id as string, data: payload });
      toast.success("User profile updated successfully");
      navigate({ to: "/users" });
      
    } catch (err: any) {
      const backendError = err?.response?.data;
      
      if (backendError && typeof backendError === 'object') {
        const fieldName = Object.keys(backendError)[0];
        toast.error(`${fieldName}: ${backendError[fieldName]}`);
      } else {
        toast.error("Failed to update user. Please check permissions.");
      }
    }
  };

  return (
    <div className="@container/main flex flex-1 flex-col gap-2 p-2 md:gap-6 md:p-6 lg:p-8">
      <h1 className="text-xl font-semibold mb-4 text-white">Edit User</h1>
      
      <DynamicForm<UserFormValues>
        key={user.id} 
        schema={userFormSchema}
        resolver={zodResolver(userFormZodSchema)}
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        submitLabel="Update User"
      />
    </div>
  );
}