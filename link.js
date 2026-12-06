/* ============ LINK KEGIATAN LAINNYA ============
   Selama daftar di bawah kosong, bagian "Kegiatan Lainnya" disembunyikan otomatis.
   Tambahkan link baru di dalam kurung siku. Yang paling atas tampil pertama.
   Contoh satu baris (hapus tanda // di depannya untuk memakai):
   // { nama: 'Nama Kegiatan', ket: 'Keterangan singkat', url: 'https://alamat-web-kegiatan' },
*/
const LINK_LAINNYA = [
  { nama: 'Arena Gembira', ket: 'Web kegiatan Arena Gembira.', url: 'https://shada-design.github.io/ARENA-GEMBIRA/' },
];

/* ============ KONTAK ANGKATAN (tampil di footer) ============
   Isi url untuk menampilkan tombolnya; yang kosong tidak ditampilkan.
*/
const KONTAK_ANGKATAN = [
  { nama: 'Instagram', url: 'https://www.instagram.com/credence_generation/' },
  { nama: 'WhatsApp',  url: '' },
  { nama: 'Email',     url: 'mailto:Istiqomh@gmail.com' }   // contoh: 'mailto:alamat@email.com'
];

/* ============ MEMORIES: VIDEO ============
   Isi url dengan file video (.mp4/.webm, mis. 'assets/video/rihlah.mp4') atau tautan YouTube.
   Contoh: { judul: 'Aftermovie Rihlah', url: 'https://youtu.be/xxxx' },
   Foto: taruh di assets/galeri/<id>-1 ... <id>-8 (lihat README).
*/
const VIDEO_KENANGAN = [

];

/* ============ OUR LEGACY ============
   Pencapaian : { judul: 'Juara ...', ket: 'Keterangan singkat' }
   Pesan      : { dari: 'Nama / jabatan', pesan: 'Isi pesan' }
   Warisan nilai sudah terisi; ubah bila perlu.
*/
const CAPAIAN_ANGKATAN = [

];
const PESAN_ANGKATAN = [

];
const WARISAN_NILAI = [
  ['Amanah', 'Kuat dan dapat dipercaya: ilmu, akhlak, dan perbuatan berjalan seiring.'],
  ['Ilmu', 'Tradisi keilmuan Islam yang dijaga dengan tulus dan ikhlas.'],
  ['Pengabdian', 'Ilmu diamalkan dan dibaktikan kepada agama, bangsa, dan masyarakat.'],
  ['Persaudaraan', 'Credence sebagai generasi perekat umat, silaturahmi yang terus terjaga.']
];

/* ============ PERKENALAN MASKOT (ubah nama, cerita, dan ciri di sini) ============ */
const MASKOT = {
  nama: 'Watsiq',
  julukan: 'Penjaga Amanah Credence'
  // cerita, tugas, dan ciri: [['Judul', 'Makna'], ...] juga boleh diisi untuk mengganti teks bawaan
};
