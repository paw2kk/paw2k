const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Konfigurasi database
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'admin123',
  database: process.env.DB_NAME || 'university_db',
  port: process.env.DB_PORT || 5432
});

// Test koneksi database
pool.connect((err, client, release) => {
  if (err) {
    console.error('Error connecting to database:', err.stack);
  } else {
    console.log('Successfully connected to database');
    release();
  }
});

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// Routes

// Halaman utama
app.get('/', async (req, res) => {
  try {
    // Ambil semua mahasiswa dengan total SKS
    const mahasiswaQuery = `
      SELECT m.*, 
             COALESCE(SUM(mk.sks), 0) as total_sks,
             COUNT(mk.id) as jumlah_mk
      FROM mahasiswa m
      LEFT JOIN mata_kuliah mk ON m.id = mk.mahasiswa_id
      GROUP BY m.id
      ORDER BY m.id DESC
    `;
    
    // Ambil semua mata kuliah dengan nama mahasiswa
    const mataKuliahQuery = `
      SELECT mk.*, m.nama as nama_mahasiswa
      FROM mata_kuliah mk
      JOIN mahasiswa m ON mk.mahasiswa_id = m.id
      ORDER BY mk.id DESC
    `;
    
    const mahasiswaResult = await pool.query(mahasiswaQuery);
    const mataKuliahResult = await pool.query(mataKuliahQuery);
    
    res.render('index', {
      mahasiswa: mahasiswaResult.rows,
      mataKuliah: mataKuliahResult.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error retrieving data');
  }
});

// Tambah mahasiswa
app.post('/mahasiswa', async (req, res) => {
  const { nama, nim, jurusan } = req.body;
  
  try {
    await pool.query(
      'INSERT INTO mahasiswa (nama, nim, jurusan) VALUES ($1, $2, $3)',
      [nama, nim, jurusan]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error adding student');
  }
});

// Hapus mahasiswa
app.post('/mahasiswa/delete/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    await pool.query('DELETE FROM mahasiswa WHERE id = $1', [id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error deleting student');
  }
});

// Tambah mata kuliah
app.post('/matakuliah', async (req, res) => {
  const { kode_mk, nama_mk, sks, mahasiswa_id } = req.body;
  
  try {
    await pool.query(
      'INSERT INTO mata_kuliah (kode_mk, nama_mk, sks, mahasiswa_id) VALUES ($1, $2, $3, $4)',
      [kode_mk, nama_mk, sks, mahasiswa_id]
    );
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error adding course');
  }
});

// Hapus mata kuliah
app.post('/matakuliah/delete/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    await pool.query('DELETE FROM mata_kuliah WHERE id = $1', [id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error deleting course');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
