# MCU Track - Medical Check Up Tracker

Aplikasi frontend sederhana untuk tracking data Medical Check Up (MCU) dengan visualisasi grafik dan analisis progress.

## Fitur

- 📊 Upload file Excel (.xlsx) dengan data MCU
- 📈 Visualisasi data dengan line chart dan bar chart
- 📋 Tabel data responsive dengan filter berdasarkan nama
- 💾 Penyimpanan data di localStorage browser
- 📱 Responsive design dengan TailwindCSS
- 🔍 Statistik lengkap (rata-rata, min, max) untuk setiap parameter

## Format Data Excel

File Excel harus memiliki kolom berikut:
- **Nama** - Nama peserta MCU
- **Jenis Kelamin** - L/P
- **Usia** - Umur dalam tahun
- **TB** - Tinggi Badan (cm)
- **BB** - Berat Badan (kg)
- **IMT** - Indeks Massa Tubuh
- **TD KA** - Tekanan Darah Kanan (sistol/diastol)
- **TD KI** - Tekanan Darah Kiri (sistol/diastol)
- **N Ka** - Nadi Kanan (bpm)
- **N Ki** - Nadi Kiri (bpm)
- **S** - Suhu tubuh (°C)
- **SPO** - Saturasi Oksigen (%)
- **GDS** - Gula Darah Sewaktu (mg/dL)
- **GDP** - Gula Darah Puasa (mg/dL)
- **CHOL** - Kolesterol (mg/dL)
- **AU** - Asam Urat (mg/dL)
- **LP** - Lingkar Perut (cm)

## Teknologi

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Excel Parser**: xlsx
- **Routing**: React Router DOM
- **Storage**: localStorage

## Development

### Prerequisites

- Node.js (versi 18 atau lebih baru)
- npm atau yarn

### Installation

```bash
# Clone repository
git clone <repository-url>
cd mcu-track

# Install dependencies
npm install

# Run development server
npm run dev
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment ke GitHub Pages

1. Pastikan repository sudah di-push ke GitHub
2. Update `base` di `vite.config.ts` sesuai nama repository
3. Deploy:

```bash
npm run deploy
```

4. Aktifkan GitHub Pages di repository settings dengan source `gh-pages` branch

## Struktur Project

```
src/
├── components/
│   ├── Upload.tsx      # Komponen upload Excel
│   ├── Table.tsx       # Tabel data MCU
│   └── Charts.tsx      # Grafik dan visualisasi
├── types/
│   └── index.ts        # TypeScript interfaces
├── utils/
│   └── excel.ts        # Helper parsing Excel
├── App.tsx             # Main app component
└── main.tsx           # Entry point
```

## Cara Penggunaan

1. **Upload Data**: Klik tombol "Pilih File Excel" dan upload file dengan format yang sesuai
2. **Filter Data**: Pilih nama dari dropdown untuk memfilter data spesifik
3. **Lihat Tabel**: Data akan ditampilkan dalam tabel responsive
4. **Analisis Grafik**: Pindah ke tab "Grafik" untuk melihat progress tiap parameter
5. **Statistik**: Lihat ringkasan statistik untuk setiap parameter kesehatan

## License

MIT License
