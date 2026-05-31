import { useState, useEffect } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

const ParkingList = () => {
  const [parkings, setParkings] = useState([]);
  const [form, setForm] = useState({ code: '', name: '', totalSpaces: '', location: '', feePerHour: '' });
  const [page, setPage] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchParkings();
  }, [page]);

  const fetchParkings = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/parking?page=${page}&limit=10`);
      setParkings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/parking', {
        code: form.code,
        name: form.name,
        totalSpaces: parseInt(form.totalSpaces),
        availableSpaces: parseInt(form.totalSpaces),
        location: form.location,
        feePerHour: parseFloat(form.feePerHour)
      });
      setMessage('Parking location registered successfully');
      setForm({ code: '', name: '', totalSpaces: '', location: '', feePerHour: '' });
      fetchParkings();
    } catch (err) {
      setMessage('Failed to register parking');
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">Parking Management</h1>

        {/* Register Form */}
        <div className="bg-white rounded-3xl shadow-sm p-8 mb-10">
          <h2 className="text-2xl font-semibold mb-6">Register New Parking</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <input type="text" placeholder="Parking Code" className="px-5 py-4 border border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none" value={form.code} onChange={(e) => setForm({...form, code: e.target.value})} required />
            <input type="text" placeholder="Parking Name" className="px-5 py-4 border border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
            <input type="number" placeholder="Total Spaces" className="px-5 py-4 border border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none" value={form.totalSpaces} onChange={(e) => setForm({...form, totalSpaces: e.target.value})} required />
            <input type="text" placeholder="Location" className="px-5 py-4 border border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none" value={form.location} onChange={(e) => setForm({...form, location: e.target.value})} required />
            <input type="number" placeholder="Fee Per Hour (RWF)" className="px-5 py-4 border border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none" value={form.feePerHour} onChange={(e) => setForm({...form, feePerHour: e.target.value})} required />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold transition">Register Parking</button>
          </form>
          {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
        </div>

        {/* List */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <div className="p-8 border-b">
            <h2 className="text-2xl font-semibold">All Parking Locations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b">
                  <th className="text-left p-6">Code</th>
                  <th className="text-left p-6">Name</th>
                  <th className="text-left p-6">Location</th>
                  <th className="text-center p-6">Total Spaces</th>
                  <th className="text-center p-6">Available</th>
                  <th className="text-right p-6">Fee/Hour</th>
                </tr>
              </thead>
              <tbody>
                {parkings.map(p => (
                  <tr key={p.id} className="border-b hover:bg-gray-50">
                    <td className="p-6 font-mono font-medium">{p.code}</td>
                    <td className="p-6">{p.name}</td>
                    <td className="p-6">{p.location}</td>
                    <td className="p-6 text-center">{p.totalSpaces}</td>
                    <td className="p-6 text-center font-semibold text-green-600">{p.availableSpaces}</td>
                    <td className="p-6 text-right font-medium">{p.feePerHour} RWF</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 flex justify-between items-center border-t">
            <button onClick={() => setPage(p => Math.max(1, p-1))} className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-2xl">Previous</button>
            <span className="font-medium">Page {page}</span>
            <button onClick={() => setPage(p => p + 1)} className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-2xl">Next</button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ParkingList;