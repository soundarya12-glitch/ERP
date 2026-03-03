import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";
import { useEffect } from "react";
import { useAuthStore } from "@/auth/auth.store";

export default function App() {
  const loadUser = useAuthStore((s) => s.loadUser);

  useEffect(() => {
    loadUser();
  }, []);

  return <RouterProvider router={router} />;
}