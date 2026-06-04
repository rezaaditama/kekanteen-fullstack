import { Navigate, Outlet } from "react-router-dom";
import { Role, useAuth } from "@/store/auth";

export const RequireRole = ({ role }: { role: Role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/" replace />;
  return <Outlet />;
};
