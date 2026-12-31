import { supabase } from
 '../lib/supabase';

import React, { useState } from 'react';

interface Reading {
  id: string;
  unit: 'ETP' | ' STP' | 'WTP';
  flowRate: string;
  ph: number;
  cod: number;
  timestamp: string;
}

interface DashboardProps {
  initialRole?: 'operator' | 'pro';
}

const mockReadings: Reading[] = [  const [readings, setReadings] = useState<Reading[]>([]);

  useEffect(() => {
    async function loadReadings() {
      const { data } = await supabase
        .from('readings')
        .select('*');
      if (data) setReadings(data);
    }
    loadReadings();
  }, []);


  { id: '1', unit: 'ETP', flowRate: '420.5 m³/h', ph: 7.2, cod: 180, timestamp: '10:00 AM' },
  { id: '2', unit: 'WTP', flowRate: '315.0 m³/h', ph: 7.0, cod: 12, timestamp: '10:05 AM' },
  { id: '3', unit: 'STP', flowRate: '210.0 m³/h', ph: 6.8, cod: 85, timestamp: '10:10 AM' },
];

export default function Dashboard({ initialRole = 'operator' }: DashboardProps) {
  const [role, setRole] = useState<'operator' | 'pro'>(initialRole);
  const [filter, setFilter] = useState<'ALL' | 'ETP' | 'WTP' | 'STP'>('ALL');

  const filteredReadings = filter === 'ALL' 
    ? mockReadings 
    : mockReadings.filter(r => r.unit === filter);

  return (
    <div className="p-4 space-y-6 max-w-4xl mx-auto">
      {/* Header & Role Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Plant Telemetry Dashboard</h1>
          <p className="text-sm text-gray-500">Real-time water & wastewater treatment monitoring</p>
        </div>
        
        <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setRole('operator')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              role === 'operator' ? 'bg-white shadow text-black' : 'text-gray-600'
            }`}
          >
            Operator
          </button>
          <button
            onClick={() => setRole('pro')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
              role === 'pro' ? 'bg-orange-600 text-white shadow' : 'text-gray-600'
            }`}
          >
            Pro Access
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['ALL', 'ETP', 'WTP', 'STP'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md ${
              filter === tab ? 'bg-black text-white' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border bg-white shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">Average Flow Rate</p>
          <p className="text-2xl font-bold mt-1">315.2 <span className="text-sm font-normal text-gray-500">m³/h</span></p>
        </div>
        <div className="p-4 rounded-xl border bg-white shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">Average pH</p>
          <p className="text-2xl font-bold mt-1">7.03</p>
        </div>
        <div className="p-4 rounded-xl border bg-white shadow-sm">
          <p className="text-xs text-gray-500 uppercase font-semibold">Active Monitoring</p>
          <p className="text-2xl font-bold mt-1 text-green-600">Online</p>
        </div>
      </div>

      {/* Data Table */}
      <div className="border rounded-xl bg-white overflow-hidden shadow-sm">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-sm font-semibold">Recent Unit Readings</h2>
          {role === 'pro' && (
            <button className="text-xs text-orange-600 font-semibold hover:underline">
              Export Pro Logbook
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-xs text-gray-500 uppercase">
                <th className="p-3">Unit</th>
                <th className="p-3">Flow Rate</th>
                <th className="p-3">pH</th>
                <th className="p-3">COD</th>
                <th className="p-3 text-right">Time</th>
                {role === 'pro' && <th className="p-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {filteredReadings.map((reading) => (
                <tr key={reading.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-3 font-semibold">{reading.unit}</td>
                  <td className="p-3">{reading.flowRate}</td>
                  <td className="p-3">{reading.ph}</td>
                  <td className="p-3">{reading.cod} mg/L</td>
                  <td className="p-3 text-right text-gray-500">{reading.timestamp}</td>
                  {role === 'pro' && (
                    <td className="p-3 text-right">
                      <button className="text-xs text-blue-600 hover:underline">Verify</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

