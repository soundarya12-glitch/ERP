import { Navigate } from "@tanstack/react-router";
import { useAuthStore } from "./auth.store";
import type { JSX } from "react/jsx-runtime";

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return null;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return children;
};
