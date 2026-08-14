import useAuthStore from "@/stores/useAuthStore";
import { Navigate, Outlet } from "react-router";

const AuthenticatedLayout = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/auth/sign-in" replace />;
  }

  return <Outlet />;
};

export default AuthenticatedLayout;
