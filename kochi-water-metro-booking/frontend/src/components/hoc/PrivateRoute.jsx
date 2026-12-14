import { Navigate } from "react-router-dom";
import { useUser } from "../../context/useUser.hook.jsx";

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;