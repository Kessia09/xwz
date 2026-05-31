import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { Car, MapPin, ArrowRight, FileText, Users } from 'lucide-react';

const Dashboard = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">Welcome to XWZ Parking</h1>
          <p className="text-gray-600 mt-2">Manage parking operations efficiently</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/parking" className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group">
            <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <MapPin className="text-blue-600" size={28} />
            </div>
            <h3 className="text-2xl font-semibold">Parking Locations</h3>
            <p className="text-gray-500 mt-2">Register and manage parking areas</p>
          </Link>

          <Link to="/entry" className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group">
            <div className="bg-green-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <ArrowRight className="text-green-600" size={28} />
            </div>
            <h3 className="text-2xl font-semibold">Vehicle Entry</h3>
            <p className="text-gray-500 mt-2">Register incoming cars</p>
          </Link>

          <Link to="/exit" className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group">
            <div className="bg-red-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <Car className="text-red-600" size={28} />
            </div>
            <h3 className="text-2xl font-semibold">Vehicle Exit</h3>
            <p className="text-gray-500 mt-2">Process exit & generate bill</p>
          </Link>

          <Link to="/reports" className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group">
            <div className="bg-purple-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <FileText className="text-purple-600" size={28} />
            </div>
            <h3 className="text-2xl font-semibold">Reports</h3>
            <p className="text-gray-500 mt-2">View entries and revenue</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;