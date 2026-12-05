Buka index.html di browser (butuh internet untuk Google Fonts). Untuk dipakai online, unggah seluruh folder ini ke hosting.
File    : index.html | style.css (warna di :root) | script.js (data kegiatan di bagian atas) | link.js (link kegiatan lain & kontak footer)
Logo    : assets/logo.webp (versi ringan dari logo.png)
Maskot  : assets/maskot/pemandu.webp
Latar   : assets/langit.webp
Lambang : assets/emblem/*.png
Musik   : taruh lagu instrumental di assets/musik.mp3 (jika tidak ada, dipakai musik sintesis bawaan).
          Volume awal/akhir dan lama fade-in diatur di script.js: VOL_AWAL, VOL_AKHIR, FADE (bagian "Musik").
Link    : tambahkan di link.js; bagian "Kegiatan Lainnya" otomatis muncul setelah ada isinya
Ikon tab: favicon.ico, assets/favicon.png, assets/apple-touch-icon.png
Pratinjau WhatsApp: assets/og.jpg. Setelah web online, ubah og:image di index.html menjadi alamat lengkap (https://...).
Galeri  : assets/galeri/<id>-1 ... <id>-8 (.jpg/.jpeg/.png/.webp), nomor harus berurutan mulai dari 1.
          Foto yang tidak ada otomatis disembunyikan; jika foto ke-1 tidak ada, tampil pesan "akan segera ditambahkan".
          id: fathul-kutub, taftis-kutub, ujian-gelombang-1, khitobah-imamah, amaliyah-tadris, ujian-gelombang-2, perfotoan, pembekalan, rihlah, yudisium, haflatu-takhrij
Personil: assets/personalia/<nama-slug>.jpg  mis. sakhiy-barraq-nabil.jpg, encep-ichlasul-rahmatullah.jpg, alamul-huda.jpg
Tautan langsung ke kegiatan: tambahkan #k-<id> di akhir alamat, mis. index.html#k-rihlah

Struktur: About Us | Our Journey (linimasa) | Our Members | Memories (foto per kegiatan + video) | Events (jadwal + kegiatan lainnya) | Our Legacy
Video, pencapaian, pesan angkatan, warisan nilai: isi di link.js (VIDEO_KENANGAN, CAPAIAN_ANGKATAN, PESAN_ANGKATAN, WARISAN_NILAI).
