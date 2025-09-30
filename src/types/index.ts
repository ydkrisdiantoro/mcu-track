export interface MCUData {
  id: string;
  nama: string;
  jenisKelamin: string;
  usia: number;
  tb: number; // Tinggi Badan
  bb: number; // Berat Badan
  imt: number;
  tdKa: string; // Tekanan Darah Kanan
  tdKi: string; // Tekanan Darah Kiri
  nKa: number; // Nadi Kanan
  nKi: number; // Nadi Kiri
  s: number; // Suhu
  spo: number; // Saturasi Oksigen
  gds: number;
  gdp: number;
  chol: number;
  au: number; // Asam Urat
  lp: number; // Lingkar Perut
  tanggal: string;
}

export interface ChartDataPoint {
  tanggal: string;
  value: number;
}

export interface PersonStats {
  nama: string;
  count: number;
  lastRecord: string;
  stats: {
    [key: string]: {
      avg: number;
      min: number;
      max: number;
    };
  };
}