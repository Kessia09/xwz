import { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

const VehicleEntry = () => {
  const [form, setForm] = useState({ plateNumber: '', parkingCode: '' });
  const [message, setMessage] = useState('');

  const handleEntry = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/vehicle/entry', form);
      setMessage(`✅ Vehicle ${form.plateNumber} entered successfully!`);
      setForm({ plateNumber: '', parkingCode: '' });
    } catch (err) {
      setMessage(err.response?.data?.message || 'Entry failed');
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-sm p-12 w-full max-w-lg">
          <div className="text-center mb-10">
            <div className="mx-auto bg-green-100 w-20 h-20 rounded-3xl flex items-center justify-center">
              <span className="text-4xl">🚘</span>
            </div>
            <h2 className="text-3xl font-bold mt-6">Vehicle Entry</h2>
            <p className="text-gray-500">Register incoming vehicle</p>
          </div>

          <form onSubmit={handleEntry} className="space-y-6">
            <input
              type="text"
              placeholder="Plate Number (e.g. RAC 456B)"
              className="w-full px-6 py-5 border border-gray-300 rounded-2xl text-lg focus:border-blue-500 focus:outline-none"
              value={form.plateNumber}
              onChange={(e) => setForm({...form, plateNumber: e.target.value.toUpperCase()})}
              required
            />
            <input
              type="text"
              placeholder="Parking Code"
              className="w-full px-6 py-5 border border-gray-300 rounded-2xl text-lg focus:border-blue-500 focus:outline-none"
              value={form.parkingCode}
              onChange={(e) => setForm({...form, parkingCode: e.target.value.toUpperCase()})}
              required
            />
            <button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700 py-5 rounded-2xl text-white text-xl font-semibold transition"
            >
              Confirm Entry
            </button>
          </form>

          {message && <p className="mt-8 text-center text-lg font-medium text-green-600">{message}</p>}
        </div>
      </div>
    </Layout>
  );
};

export default VehicleEntry;