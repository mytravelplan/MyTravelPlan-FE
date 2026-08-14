import useAuthStore from "@/stores/useAuthStore";
import { Navigate, Outlet } from "react-router";

const UnauthenticatedLayout = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default UnauthenticatedLayout;
