CREATE TABLE IF NOT EXISTS mahasiswa (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    nim VARCHAR(20) UNIQUE NOT NULL,
    jurusan VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mata_kuliah (
    id SERIAL PRIMARY KEY,
    kode_mk VARCHAR(10) NOT NULL,
    nama_mk VARCHAR(100) NOT NULL,
    sks INTEGER NOT NULL,
    mahasiswa_id INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id) ON DELETE CASCADE
);

-- Insert data contoh mahasiswa
INSERT INTO mahasiswa (nama, nim, jurusan) VALUES
('Budi Santoso', '220101', 'Teknik Informatika'),
('Siti Aminah', '220102', 'Sistem Informasi'),
('Ahmad Rizki', '220103', 'Teknik Komputer');

-- Insert data contoh mata kuliah
INSERT INTO mata_kuliah (kode_mk, nama_mk, sks, mahasiswa_id) VALUES
('TIF101', 'Pemrograman Web', 3, 1),
('TIF102', 'Basis Data', 3, 1),
('TIF103', 'Algoritma dan Struktur Data', 4, 1),
('SIF101', 'Analisis Sistem', 3, 2),
('SIF102', 'Manajemen Proyek', 2, 2),
('TK101', 'Arsitektur Komputer', 3, 3);
