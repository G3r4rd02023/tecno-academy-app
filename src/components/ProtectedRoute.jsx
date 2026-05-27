import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // O un spinner

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si no se especifican roles, cualquier usuario autenticado pasa
  if (!allowedRoles) {
    return children;
  }

  // Mapeo de roles de texto a números si es necesario
  const roleMap = {
    'Admin': 0,
    'Instructor': 1,
    'Student': 2
  };

  const userRoleValue = typeof user.role === 'string' ? roleMap[user.role] : user.role;

  if (!allowedRoles.includes(userRoleValue)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
