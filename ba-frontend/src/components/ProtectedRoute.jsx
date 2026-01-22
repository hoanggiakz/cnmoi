import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowRoles && !allowRoles.includes(role)) {
    // Redirect user to appropriate default page based on role
    if (role === "ADMIN") {
      return <Navigate to="/dashboard" replace />;
    } else if (role === "STAFF") {
      return <Navigate to="/inventory" replace />;
    } else {
      // Unknown role: force login (or show unauthorized page)
      return <Navigate to="/login" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;