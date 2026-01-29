import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const RoleRoute = ({ allowedRoles }) => {
  const { user } = useAuth();

  return allowedRoles.includes(user?.role)
    ? <Outlet />
    : <Navigate to="/" />;
};

export default RoleRoute;
