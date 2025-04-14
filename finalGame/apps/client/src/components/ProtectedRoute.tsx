import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // Check if user is logged in - assuming you store this in localStorage
  // You might need to adjust this based on how your authentication is implemented
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  // If not logged in, redirect to home page
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }
  
  // If logged in, render the protected component
  return <>{children}</>;
};

export default ProtectedRoute;
