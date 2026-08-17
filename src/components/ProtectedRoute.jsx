import { Navigate } from "react-router-dom";
import Spinner from "./ui/Spinner";

export default function ProtectedRoute({ user, loading, children }) {
  if (loading) return <Spinner fullScreen />;
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}