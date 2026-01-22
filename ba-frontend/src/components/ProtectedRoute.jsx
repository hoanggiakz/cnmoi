import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowRoles && !allowRoles.includes(role)) {
    return <Navigate to="/inventory" replace />;
  }

  return children;
};

export default ProtectedRoute;
