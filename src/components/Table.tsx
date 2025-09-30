import React from 'react';
import type { MCUData } from '../types';

interface TableProps {
  data: MCUData[];
  selectedName: string;
}

const Table: React.FC<TableProps> = ({ data, selectedName }) => {
  const filteredData = selectedName ? data.filter(item => item.nama === selectedName) : data;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Data MCU
          {selectedName && (
            <span className="ml-2 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium">
              {selectedName}
            </span>
          )}
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider sticky left-0 bg-gray-50">Nama</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Jenis Kelamin</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Usia</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">TB</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">BB</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">IMT</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">TD KA</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">TD KI</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">N Ka</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">N Ki</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Suhu</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">SPO</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">GDS</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">GDP</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">CHOL</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">AU</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">LP</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Tanggal</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredData.map((item, index) => (
              <tr key={item.id} className={`hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-gray-900 sticky left-0 bg-inherit">{item.nama}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.jenisKelamin}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.usia}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.tb}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.bb}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 font-medium">{item.imt}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.tdKa}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.tdKi}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.nKa}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.nKi}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.s}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.spo}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 font-medium">{item.gds}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 font-medium">{item.gdp}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 font-medium">{item.chol}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600 font-medium">{item.au}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.lp}</td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{item.tanggal}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-500 text-lg font-medium">Tidak ada data yang ditemukan</p>
            <p className="text-gray-400 text-sm mt-1">Upload file Excel untuk memulai</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Table;