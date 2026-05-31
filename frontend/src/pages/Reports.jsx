import { useState } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';

const Reports = () => {
  const [type, setType] = useState('entries');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [data, setData] = useState([]);

  const fetchReport = async () => {
    if (!startDate || !endDate) return alert("Please select both dates");
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/${type}?startDate=${startDate}&endDate=${endDate}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">System Reports</h1>

        <div className="bg-white rounded-3xl shadow-sm p-8">
          <div className="flex gap-4 mb-8">
            <button onClick={() => setType('entries')} className={`px-8 py-4 rounded-2xl font-medium ${type === 'entries' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Vehicle Entries</button>
            <button onClick={() => setType('exits')} className={`px-8 py-4 rounded-2xl font-medium ${type === 'exits' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Vehicle Exits</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <input type="date" className="px-6 py-4 border border-gray-300 rounded-2xl" onChange={(e) => setStartDate(e.target.value)} />
            <input type="date" className="px-6 py-4 border border-gray-300 rounded-2xl" onChange={(e) => setEndDate(e.target.value)} />
          </div>

          <button onClick={fetchReport} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl text-lg font-semibold">Generate Report</button>
        </div>

        {data.length > 0 && (
          <div className="mt-10 bg-white rounded-3xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-6 text-left">Plate Number</th>
                  <th className="p-6 text-left">Parking Code</th>
                  <th className="p-6 text-left">Entry Time</th>
                  {type === 'exits' && <th className="p-6 text-left">Exit Time</th>}
                  {type === 'exits' && <th className="p-6 text-right">Amount (RWF)</th>}
                </tr>
              </thead>
              <tbody>
                {data.map(item => (
                  <tr key={item.id} className="border-t hover:bg-gray-50">
                    <td className="p-6 font-mono">{item.plateNumber}</td>
                    <td className="p-6">{item.parkingCode}</td>
                    <td className="p-6">{new Date(item.entryDateTime).toLocaleString()}</td>
                    {type === 'exits' && <td className="p-6">{new Date(item.exitDateTime).toLocaleString()}</td>}
                    {type === 'exits' && <td className="p-6 text-right font-bold text-green-600">{item.chargedAmount}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Reports;