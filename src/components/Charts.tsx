import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import type { MCUData, ChartDataPoint } from '../types';

interface ChartsProps {
  data: MCUData[];
  selectedName: string;
}

const Charts: React.FC<ChartsProps> = ({ data, selectedName }) => {
  const filteredData = selectedName ? data.filter(item => item.nama === selectedName) : data;
  
  // Prepare chart data for different parameters
  const prepareChartData = (parameter: keyof MCUData): ChartDataPoint[] => {
    return filteredData
      .map(item => ({
        tanggal: item.tanggal,
        value: Number(item[parameter]) || 0
      }))
      .sort((a, b) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime());
  };

  // Calculate statistics
  const calculateStats = (parameter: keyof MCUData) => {
    const values = filteredData.map(item => Number(item[parameter]) || 0).filter(val => val > 0);
    if (values.length === 0) return { avg: 0, min: 0, max: 0 };
    
    const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    
    return { avg: Math.round(avg * 100) / 100, min, max };
  };

  const parameters = [
    { key: 'imt', label: 'IMT', color: '#8884d8' },
    { key: 'gds', label: 'GDS', color: '#82ca9d' },
    { key: 'gdp', label: 'GDP', color: '#ffc658' },
    { key: 'chol', label: 'CHOL', color: '#ff7300' },
    { key: 'au', label: 'Asam Urat', color: '#00ff00' },
    { key: 'lp', label: 'Lingkar Perut', color: '#ff00ff' }
  ];

  if (!selectedName) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="text-center">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Grafik Progress</h2>
          <p className="text-gray-500 text-lg">Pilih nama untuk melihat grafik progress</p>
          <p className="text-gray-400 text-sm mt-2">Grafik akan menampilkan trend kesehatan dari waktu ke waktu</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistics Summary */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Statistik untuk {selectedName}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {parameters.map(param => {
            const stats = calculateStats(param.key as keyof MCUData);
            return (
              <div key={param.key} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-3">
                  <div 
                    className="w-4 h-4 rounded-full mr-3" 
                    style={{backgroundColor: param.color}}
                  ></div>
                  <h3 className="font-bold text-gray-800 text-lg">{param.label}</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rata-rata:</span>
                    <span className="font-bold text-blue-600">{stats.avg}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Minimum:</span>
                    <span className="font-bold text-green-600">{stats.min}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Maksimum:</span>
                    <span className="font-bold text-red-600">{stats.max}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      {parameters.map(param => {
        const chartData = prepareChartData(param.key as keyof MCUData);
        
        if (chartData.length === 0 || chartData.every(d => d.value === 0)) {
          return null;
        }

        return (
          <div key={param.key} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div 
                className="w-4 h-4 rounded-full mr-3" 
                style={{backgroundColor: param.color}}
              ></div>
              Progress {param.label}
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="tanggal" 
                    tick={{fontSize: 12}}
                    tickLine={{stroke: '#d1d5db'}}
                  />
                  <YAxis 
                    tick={{fontSize: 12}}
                    tickLine={{stroke: '#d1d5db'}}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={param.color} 
                    strokeWidth={3}
                    dot={{ fill: param.color, strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: param.color, strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}

      {/* Overall Comparison Bar Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Perbandingan Parameter Terbaru
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={parameters.map(param => ({
              parameter: param.label,
              value: filteredData.length > 0 ? Number(filteredData[filteredData.length - 1][param.key as keyof MCUData]) || 0 : 0
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="parameter" 
                tick={{fontSize: 12}}
                tickLine={{stroke: '#d1d5db'}}
              />
              <YAxis 
                tick={{fontSize: 12}}
                tickLine={{stroke: '#d1d5db'}}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar 
                dataKey="value" 
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;