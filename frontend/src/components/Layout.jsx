import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Car, LogOut, Home, MapPin, ArrowRight, ArrowLeft, FileText } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl">
              <Car size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">XWZ Parking</h1>
              <p className="text-xs text-gray-500 -mt-1">Kigali • Rwanda</p>
            </div>
          </div>

          <div className="flex items-center gap-8 text-sm">
            <Link to="/" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <Home size={18} /> Dashboard
            </Link>
            <Link to="/parking" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <MapPin size={18} /> Parking
            </Link>
            <Link to="/entry" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <ArrowRight size={18} /> Entry
            </Link>
            <Link to="/exit" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <ArrowLeft size={18} /> Exit
            </Link>
            <Link to="/reports" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <FileText size={18} /> Reports
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-medium text-gray-800">{user?.firstName}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role?.toLowerCase()}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main>{children}</main>
    </div>
  );
};

export default Layout;