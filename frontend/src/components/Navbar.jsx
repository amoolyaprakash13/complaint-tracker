import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-700 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <Link to="/" className="text-xl font-bold tracking-wide">
        🛡️ ComplaintDesk
      </Link>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-indigo-200 text-sm">👤 {user.name}</span>
            {user.role === 'admin' && (
              <Link to="/admin" className="bg-yellow-400 text-gray-900 text-sm font-semibold px-3 py-1 rounded-full hover:bg-yellow-300 transition">
                Admin Panel
              </Link>
            )}
            <Link to="/dashboard" className="text-sm hover:text-indigo-200 transition">
              My Complaints
            </Link>
            <button onClick={handleLogout} className="bg-indigo-500 hover:bg-indigo-400 text-sm px-4 py-1.5 rounded-full transition">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm hover:text-indigo-200">Login</Link>
            <Link to="/register" className="bg-white text-indigo-700 text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-indigo-50 transition">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}