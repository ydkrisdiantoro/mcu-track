import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Upload from './components/Upload';
import Table from './components/Table';
import Charts from './components/Charts';
import { getFromLocalStorage, getUniqueNames, clearLocalStorage } from './utils/excel';
import type { MCUData } from './types';

const Navigation: React.FC<{ currentPath: string }> = ({ currentPath }) => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="bg-white rounded-lg p-2 mr-3">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold">MCU Track</h1>
          </div>
          <div className="flex space-x-2">
            <Link 
              to="/" 
              className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                currentPath === '/' 
                  ? 'bg-white text-blue-600 shadow-md' 
                  : 'bg-blue-800 hover:bg-blue-700 text-white'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/charts" 
              className={`px-6 py-2 rounded-lg transition-all duration-200 ${
                currentPath === '/charts' 
                  ? 'bg-white text-blue-600 shadow-md' 
                  : 'bg-blue-800 hover:bg-blue-700 text-white'
              }`}
            >
              Grafik
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Dashboard: React.FC<{
  data: MCUData[];
  selectedName: string;
  setSelectedName: (name: string) => void;
  onDataUploaded: (data: MCUData[]) => void;
  onClearData: () => void;
  uniqueNames: string[];
}> = ({ data, selectedName, setSelectedName, onDataUploaded, onClearData, uniqueNames }) => {
  return (
    <div>
      <Upload onDataUploaded={onDataUploaded} />
      
      {/* Filter and Controls */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex-1">
            <label htmlFor="name-filter" className="block text-sm font-semibold text-gray-700 mb-3">
              Filter berdasarkan Nama:
            </label>
            <select
              id="name-filter"
              value={selectedName}
              onChange={(e) => setSelectedName(e.target.value)}
              className="w-full lg:w-80 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
            >
              <option value="">Semua Data</option>
              {uniqueNames.map(name => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="text-sm text-gray-600 bg-gray-100 px-4 py-3 rounded-lg font-medium">
              Total: <span className="font-bold text-blue-600">{data.length}</span> record
            </div>
            {data.length > 0 && (
              <button
                onClick={onClearData}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors shadow-md hover:shadow-lg flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Hapus Semua Data
              </button>
            )}
          </div>
        </div>
      </div>

      <Table data={data} selectedName={selectedName} />
    </div>
  );
};

const ChartsPage: React.FC<{
  data: MCUData[];
  selectedName: string;
  setSelectedName: (name: string) => void;
  uniqueNames: string[];
}> = ({ data, selectedName, setSelectedName, uniqueNames }) => {
  return (
    <div>
      {/* Filter */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
        <label htmlFor="chart-name-filter" className="block text-sm font-semibold text-gray-700 mb-3">
          Pilih Nama untuk Melihat Grafik:
        </label>
        <select
          id="chart-name-filter"
          value={selectedName}
          onChange={(e) => setSelectedName(e.target.value)}
          className="w-full lg:w-80 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
        >
          <option value="">Pilih Nama</option>
          {uniqueNames.map(name => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <Charts data={data} selectedName={selectedName} />
    </div>
  );
};

const AppContent: React.FC = () => {
  const [data, setData] = useState<MCUData[]>([]);
  const [selectedName, setSelectedName] = useState<string>('');
  const location = useLocation();

  useEffect(() => {
    const existingData = getFromLocalStorage();
    setData(existingData);
  }, []);

  const handleDataUploaded = (_newData: MCUData[]) => {
    const existingData = getFromLocalStorage();
    setData(existingData);
  };

  const handleClearData = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus semua data MCU?')) {
      clearLocalStorage();
      setData([]);
      setSelectedName('');
    }
  };

  const uniqueNames = getUniqueNames(data);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation currentPath={location.pathname} />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Routes>
          <Route 
            path="/" 
            element={
              <Dashboard
                data={data}
                selectedName={selectedName}
                setSelectedName={setSelectedName}
                onDataUploaded={handleDataUploaded}
                onClearData={handleClearData}
                uniqueNames={uniqueNames}
              />
            } 
          />
          <Route 
            path="/charts" 
            element={
              <ChartsPage
                data={data}
                selectedName={selectedName}
                setSelectedName={setSelectedName}
                uniqueNames={uniqueNames}
              />
            } 
          />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
