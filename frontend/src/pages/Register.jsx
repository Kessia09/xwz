import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [form, setForm] = useState({ 
    firstName: '', 
    lastName: '', 
    email: '', 
    password: '',
    role: 'ATTENDANT'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center">
            <span className="text-white text-3xl">🚗</span>
          </div>
          <h2 className="text-3xl font-bold mt-6 text-gray-900">Create Account</h2>
          <p className="text-gray-500 mt-2">Join XWZ Parking System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="First Name" 
              className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all" 
              onChange={(e) => setForm({...form, firstName: e.target.value})} 
              required 
            />
            <input 
              type="text" 
              placeholder="Last Name" 
              className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all" 
              onChange={(e) => setForm({...form, lastName: e.target.value})} 
              required 
            />
          </div>

          <input 
            type="email" 
            placeholder="Email Address" 
            className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all" 
            onChange={(e) => setForm({...form, email: e.target.value})} 
            required 
          />

          <input 
            type="password" 
            placeholder="Password" 
            className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all" 
            onChange={(e) => setForm({...form, password: e.target.value})} 
            required 
          />

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Role</label>
            <select 
              className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500 transition-all bg-white"
              value={form.role}
              onChange={(e) => setForm({...form, role: e.target.value})}
            >
              <option value="ATTENDANT">Parking Attendant</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold text-lg transition-all active:scale-95"
          >
            Create Account
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account? <Link to="/login" className="text-blue-600 font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;