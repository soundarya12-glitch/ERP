
import { DynamicForm } from "@/shared/components/forms/DynamicForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { userFormSchema, userFormZodSchema,type UserFormValues } from "../forms/userForm.schema";
import { useCreateUser } from "../users.hooks";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

export default function CreateUserPage() {
  const navigate = useNavigate();
  const createUser = useCreateUser();

  const defaultValues: UserFormValues = {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "", 
    is_owner: true,
    is_employee: true,
    status: "active", 
  };

  async function handleSubmit(data: UserFormValues) {
    try {
      // Data normalization before API call
      const payload: any = { 
        ...data,
        is_active: data.status === "active" 
      };

      // Cleaning up redundant keys to avoid backend schema conflicts
      delete payload.organization;

      // Ensure password is only sent if provided by the user
      if (!payload.password?.trim()) {
        delete payload.password;
      }

      await createUser.mutateAsync(payload);
      
      toast.success("User created successfully!");
      navigate({ to: "/users" });

    } catch (error: any) {
      const serverErrorMessage = error?.response?.data?.message || "Check network connection";
      
      // Providing clear feedback if email/unique constraints fail
      toast.error(`Submission failed: ${serverErrorMessage}`);
      console.error("DEBUG_USER_CREATE:", error); 
    }
  }

  return (
    <div className="@container/main flex flex-1 flex-col gap-2 p-2 md:gap-6 md:p-6 lg:p-8">
      <h1 className="text-xl font-semibold mb-4 text-white">Create User</h1>

      <DynamicForm<UserFormValues>
        schema={userFormSchema}
        resolver={zodResolver(userFormZodSchema)}
        onSubmit={handleSubmit}
        defaultValues={defaultValues}
        submitLabel="Create User"
      />
    </div>
  );
}