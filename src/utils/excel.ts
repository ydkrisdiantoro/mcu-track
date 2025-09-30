import * as XLSX from 'xlsx';
import type { MCUData } from '../types';

export const parseExcelFile = (file: File): Promise<MCUData[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        const mcuData: MCUData[] = jsonData.map((row: any, index: number) => ({
          id: `${Date.now()}-${index}`,
          nama: row['Nama'] || row['nama'] || '',
          jenisKelamin: row['Jenis Kelamin'] || row['jenisKelamin'] || row['jenis_kelamin'] || '',
          usia: Number(row['Usia'] || row['usia'] || 0),
          tb: Number(row['TB'] || row['tb'] || 0),
          bb: Number(row['BB'] || row['bb'] || 0),
          imt: Number(row['IMT'] || row['imt'] || 0),
          tdKa: String(row['TD KA'] || row['tdKa'] || row['td_ka'] || ''),
          tdKi: String(row['TD KI'] || row['tdKi'] || row['td_ki'] || ''),
          nKa: Number(row['N Ka'] || row['nKa'] || row['n_ka'] || 0),
          nKi: Number(row['N Ki'] || row['nKi'] || row['n_ki'] || 0),
          s: Number(row['S'] || row['s'] || row['Suhu'] || row['suhu'] || 0),
          spo: Number(row['SPO'] || row['spo'] || 0),
          gds: Number(row['GDS'] || row['gds'] || 0),
          gdp: Number(row['GDP'] || row['gdp'] || 0),
          chol: Number(row['CHOL'] || row['chol'] || 0),
          au: Number(row['AU'] || row['au'] || 0),
          lp: Number(row['LP'] || row['lp'] || 0),
          tanggal: new Date().toISOString().split('T')[0] // Default to today
        }));
        
        resolve(mcuData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsBinaryString(file);
  });
};

export const saveToLocalStorage = (data: MCUData[]) => {
  const existingData = getFromLocalStorage();
  const combinedData = [...existingData, ...data];
  localStorage.setItem('mcuData', JSON.stringify(combinedData));
};

export const getFromLocalStorage = (): MCUData[] => {
  const data = localStorage.getItem('mcuData');
  return data ? JSON.parse(data) : [];
};

export const clearLocalStorage = () => {
  localStorage.removeItem('mcuData');
};

export const getUniqueNames = (data: MCUData[]): string[] => {
  const names = data.map(item => item.nama);
  return [...new Set(names)].filter(name => name.trim() !== '');
};