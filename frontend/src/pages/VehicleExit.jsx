import { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

const VehicleExit = () => {
  const [form, setForm] = useState({ plateNumber: '', parkingCode: '' });
  const [bill, setBill] = useState(null);

  const handleExit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/vehicle/exit', form);
      setBill(res.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Exit failed');
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-sm p-12 w-full max-w-lg">
          <div className="text-center mb-10">
            <div className="mx-auto bg-red-100 w-20 h-20 rounded-3xl flex items-center justify-center">
              <span className="text-4xl">🚗</span>
            </div>
            <h2 className="text-3xl font-bold mt-6">Vehicle Exit</h2>
            <p className="text-gray-500">Process exit and generate bill</p>
          </div>

          <form onSubmit={handleExit} className="space-y-6">
            <input type="text" placeholder="Plate Number" className="w-full px-6 py-5 border border-gray-300 rounded-2xl text-lg" value={form.plateNumber} onChange={(e) => setForm({...form, plateNumber: e.target.value.toUpperCase()})} required />
            <input type="text" placeholder="Parking Code" className="w-full px-6 py-5 border border-gray-300 rounded-2xl text-lg" value={form.parkingCode} onChange={(e) => setForm({...form, parkingCode: e.target.value.toUpperCase()})} required />
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 py-5 rounded-2xl text-white text-xl font-semibold transition">Process Exit</button>
          </form>

          {bill && (
            <div className="mt-10 p-8 bg-gray-50 rounded-2xl border">
              <h3 className="font-bold text-2xl mb-6">Payment Receipt</h3>
              <div className="space-y-3 text-lg">
                <p><strong>Plate:</strong> {bill.plateNumber}</p>
                <p><strong>Parking:</strong> {bill.parkingCode}</p>
                <p><strong>Entry:</strong> {new Date(bill.entryDateTime).toLocaleString()}</p>
                <p><strong>Exit:</strong> {new Date(bill.exitDateTime).toLocaleString()}</p>
              </div>
              <div className="mt-8 pt-6 border-t text-3xl font-bold text-green-600">
                Total: {bill.chargedAmount} RWF
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default VehicleExit;