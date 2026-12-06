/* ============ DATA KONTEN (ubah di sini) ============ */
/* Foto galeri : assets/galeri/<id>-1.jpg … <id>-8.jpg (jpg/jpeg/png/webp)
   Foto personil: assets/personalia/<nama-slug>.jpg  (contoh: sakhiy-barraq-nabil.jpg)
   Link kegiatan lainnya: lihat link.js */
const GALERI_JUMLAH = 8; // minimal 7 foto per kegiatan

const ACARA = [
 {id:'fathul-kutub', n:'Fathul Kutub wa Bahtsul Masail', d:'28 Okt – 1 Nov 2026', h:'17–21 Jumadil Ula 1448 H', s:'2026-10-28', e:'2026-11-01',
  t:'Menggali hukum dari kitab kuning',
  desc:'Siswa akhir mencari, memahami, dan membahas masalah keagamaan berdasarkan dalil serta penjelasan para ulama dalam kitab-kitab kuning, lalu mempertanggungjawabkannya di hadapan pembimbing dan kelompok.',
  tj:['Mencari hukum, dalil, dan penjelasan suatu permasalahan','Memperdalam fikih, hadis, tafsir, dan akidah','Menyampaikan dan mempertanggungjawabkan hasil pembahasan'],
  hasil:'Siswa mampu mencari, memahami, dan membahas permasalahan keagamaan dengan merujuk pada kitab-kitab kuning.',
  pj:['Ahsanul Muttaqien, M.Si.','Miftahul Uyun, Lc.','Hafiez Azizi','Anlika Adzra Nabila'],
  ag:['Pembekalan fikih, hadis, tauhid, tafsir','Fathul kutub per kelompok','Bahtsul masail perdana & malam hari']},
 {id:'taftis-kutub', n:'Taftis Kutub', d:'4 Des 2026', h:'24 Jumadil Akhir 1448 H', s:'2026-12-04', e:'2026-12-04',
  t:'Menjaga sumber ilmu',
  desc:'Pengecekan kelengkapan buku pelajaran wajib selama pendidikan di PPMDI sekaligus menumbuhkan tanggung jawab menjaga sumber ilmu pengetahuan.',
  tj:['Mengetahui tingkat kelengkapan buku wajib setiap siswa akhir','Mengidentifikasi buku hilang, rusak, tertukar, atau belum dimiliki','Memastikan seluruh permasalahan buku terselesaikan'],
  hasil:'Siswa memiliki kelengkapan literatur keilmuan dan menuntaskan tanggung jawab buku selama masa pendidikan.',
  pj:['Miftahul Uyun, Lc.','Muhammad Helmi Nabawi','Abhinaya Bayu Khoiruyasa','Azzahra Ramadhani Sukma'],
  ag:['Pengecekan buku tulis & kitab','Merangkum pelajaran']},
 {id:'ujian-gelombang-1', n:'Ujian Gelombang 1', d:'7 – 16 Des 2026', h:'27 Jumadil Akhir – 7 Rajab 1448 H', s:'2026-12-07', e:'2026-12-16',
  t:'Evaluasi materi kelas 1–5',
  desc:'Ujian tertulis yang mencakup materi pelajaran KMI kelas 1 sampai 5 sebagai evaluasi penguasaan materi yang telah ditempuh santri.',
  tj:['Mengukur pemahaman materi pelajaran kelas 1–5 KMI','Menjadi bahan evaluasi kemampuan akademik santri'],
  hasil:'Gambaran penguasaan akademik santri sebagai bekal ujian berikutnya.',
  pj:['Ahsanul Muttaqien, M.Si.','Miftahul Uyun, Lc.','Hafiez Azizi','Anlika Adzra Nabila'],
  ag:['Taujihad menjelang ujian','Ujian tulis']},
 {id:'khitobah-imamah', n:'Khitobah Imamah', d:'14 – 16 Feb 2027', h:'7–9 Ramadhan 1448 H', s:'2027-02-14', e:'2027-02-16',
  t:'Imam, khatib, dan penghafal Al-Qur’an',
  desc:'Pembinaan dan pengukuran kemampuan siswa akhir KMI dalam menjalankan peran sebagai imam, khatib, serta penghafal Al-Qur’an yang berilmu.',
  tj:['Memimpin salat berjamaah sesuai ketentuan syariat','Menyusun materi dan menyampaikan khutbah sesuai tuntunan Islam','Membaca dan menghafal ayat dengan tartil sesuai tajwid','Membentuk kesiapan mental dan spiritual sebagai imam dan khatib'],
  hasil:'Siswa tidak hanya menguasai teori keagamaan, tetapi mampu mengamalkannya di tengah masyarakat.',
  pj:['Masluh Ardabili, S.Ag.','H. Kholid Ma’mun, Lc., M.A.','Mega Tri Cahyani'],
  ag:['Pembekalan imamah & khitobah','Praktik imamah','Praktik khitobah','Penyetoran hafalan Al-Qur’an']},
 {id:'amaliyah-tadris', n:'Amaliyah Tadris', d:'5 – 15 Apr 2027', h:'27 Syawal – 7 Dzulqa’dah 1448 H', s:'2027-04-05', e:'2027-04-15',
  t:'Praktik mengajar profesional',
  desc:'Praktik mengajar untuk membekali siswa akhir KMI dengan penguasaan materi dan keterampilan mengajar yang profesional, kreatif, dan bertanggung jawab.',
  tj:['Menyusun persiapan mengajar, menyampaikan materi, mengelola kelas, dan mengevaluasi','Setiap siswa mampu menyusun I’dad Tadris sesuai ketentuan','Menerapkan metode yang tepat dan kreatif sesuai karakter peserta didik','Membentuk kesiapan mental dan profesionalisme pendidik'],
  hasil:'Kemampuan nyata merencanakan, melaksanakan, dan mengevaluasi proses pembelajaran.',
  pj:['Ahsanul Muttaqien, M.Si.','Drs. H. Fuad Nawawi, M.M.','Syamsul Hadi, S.Sos.I., M.Pd.','Nurus Sulhatin Nufus','Miftahul Uyun, Lc.','Hafiez Azizi','Anlika Adzra Nabila'],
  ag:['Pembekalan amaliyatut tadris (3 hari)','Ujian tarbiyah','Amaliyah & naqdu perdana','Amaliyah per kelompok']},
 {id:'ujian-gelombang-2', n:'Ujian Gelombang 2', d:'19 Apr – 9 Mei 2027', h:'11 Dzulqa’dah – 2 Dzulhijjah 1448 H', s:'2027-04-19', e:'2027-05-09',
  t:'Evaluasi menyeluruh kelas 1–6',
  desc:'Ujian lisan dan tertulis yang mencakup materi KMI kelas 1 sampai 6; evaluasi lanjutan atas keseluruhan materi pembelajaran KMI.',
  tj:['Mengukur penguasaan materi kelas 1–6 KMI','Mengevaluasi kesiapan akademik pada akhir masa pendidikan','Menjadi salah satu bahan pertimbangan kelulusan'],
  hasil:'Ukuran kesiapan akademik santri untuk menuju yudisium.',
  pj:['Ahsanul Muttaqien, M.Si.','Miftahul Uyun, Lc.','Hafiez Azizi','Anlika Adzra Nabila'],
  ag:['Ujian lisan enam hari','Taujihad wal irsyadat','Ujian tulis 13 hari']},
 {id:'perfotoan', n:'Perfotoan Santri Akhir KMI', d:'22 Mei 2027', h:'15 Dzulhijjah 1448 H', s:'2027-05-22', e:'2027-05-22',
  t:'Mengabadikan kebersamaan angkatan',
  desc:'Sesi perfotoan seluruh santri akhir KMI untuk mengabadikan kebersamaan angkatan Credence Generation.',
  tj:['Mendokumentasikan seluruh santri akhir KMI'],
  hasil:'Dokumentasi kebersamaan angkatan Credence Generation.',
  pj:['Dr. Encep Ichlasul Rahmatullah, M.Pd.','Anlika Adzra Nabila'],
  ag:['Perfotoan santri akhir KMI']},
 {id:'pembekalan', n:'Pembekalan Pengabdian', d:'24 Mei 2027', h:'17 Dzulhijjah 1448 H', s:'2027-05-24', e:'2027-05-24',
  t:'Siap menjalankan amanah',
  desc:'Mempersiapkan kader pendidik dan pengabdi yang ikhlas, berintegritas, berdisiplin, serta kompeten dalam melaksanakan amanah pengabdian di lembaga pendidikan Islam.',
  tj:['Memahami makna pengabdian sebagai pengamalan ilmu','Memiliki kesiapan mental, kesabaran, dan keikhlasan','Memiliki kemampuan komunikasi dan koordinasi yang baik','Mampu beradaptasi dan menyelesaikan masalah secara bijaksana'],
  hasil:'Siswa siap menjalankan amanah pengabdian selama satu tahun serta mendidik, membimbing, dan memimpin.',
  pj:['Isa Barid, S.Pd.','Masluh Ardabili, S.Ag.','Ahsanul Muttaqien, M.Si.','Miftahul Uyun, Lc.','Hafiez Azizi','Abhinaya Bayu Khoiruyasa','Anlika Adzra Nabila'],
  ag:['Pembekalan kewirausahaan','Pembekalan advokasi hukum']},
 {id:'rihlah', n:'Rihlah Iqtishadiyah', d:'26 – 27 Mei 2027', h:'19–20 Dzulhijjah 1448 H', s:'2027-05-26', e:'2027-05-27',
  t:'Menjelajahi Ilmu, Membangun Masa Depan',
  desc:'Pembelajaran di luar lingkungan formal untuk memperluas wawasan, membangun karakter, serta menumbuhkan semangat inovasi dan kewirausahaan melalui kunjungan edukatif.',
  tj:['Mengetahui perkembangan teknologi informasi dan komunikasi','Mengenal budaya profesional dan inovasi perusahaan teknologi','Memahami teknologi dan kewirausahaan berbasis inovasi','Membangun silaturahmi dan mempererat persaudaraan'],
  hasil:'Pola pikir visioner, inovatif, dan solutif; memahami hubungan ilmu, teknologi, dan kemandirian ekonomi.',
  pj:['Dr. Encep Ichlasul Rahmatullah, M.Pd.','Farhan Khalilullah','Anlika Adzra Nabila'],
  ag:['Masjid Raya Al-Jabbar','Telkom Corporate University','Minimania Lembang','Ponpes Daarut Tauhiid','Bandung Techno Park','JANS Park & Cibaduyut']},
 {id:'yudisium', n:'Sidang Kelulusan & Yudisium', d:'16 Jun 2027', h:'11 Muharram 1449 H', s:'2027-06-16', e:'2027-06-16',
  t:'Penetapan hasil akhir pendidikan',
  desc:'Penetapan dan pengumuman hasil kelulusan santri berdasarkan evaluasi akademik serta ketentuan pendidikan pesantren; tahap akhir sebelum Haflatu Takhrij.',
  tj:['Menetapkan hasil akhir pendidikan santri','Menjadi tahap evaluasi akhir sebelum Haflatu Takhrij'],
  hasil:'Kelulusan siswa akhir KMI yang resmi ditetapkan.',
  pj:['Isa Barid, S.Pd.','Masluh Ardabili, S.Ag.','Ahsanul Muttaqien, M.Si.','Miftahul Uyun, Lc.','Hafiez Azizi','Abhinaya Bayu Khoiruyasa','Anlika Adzra Nabila'],
  ag:['Sidang kelulusan 07.00–17.00','Yudisium 20.00–22.00']},
 {id:'haflatu-takhrij', n:'Haflatu Takhrij (Wisuda)', d:'20 Jun 2027', h:'15 Muharram 1449 H', s:'2027-06-20', e:'2027-06-20',
  t:'Puncak: lahirnya alumni',
  desc:'Momentum apresiasi atas keberhasilan pendidikan siswa akhir KMI sekaligus titik awal lahirnya alumni yang berilmu, berakhlak mulia, mandiri, dan siap mengabdi kepada agama, bangsa, dan masyarakat.',
  tj:['Meresmikan kelulusan dan mengapresiasi dedikasi siswa','Memperkuat silaturahmi alumni, wali santri, guru, dan pesantren'],
  hasil:'Alumni KMI yang menjaga nilai kepesantrenan, mengamalkan ilmu, dan bermanfaat bagi agama, bangsa, serta masyarakat.',
  pj:['Ir. Imam Mahdi','Alamul Huda','Wildan Razka Pratama','Mega Tri Cahyani','Anlika Adzra Nabila'],
  ag:['Hadroh & marawis','Sambutan ketua angkatan, wali santri, pimpinan','Pembacaan SK kelulusan & predikat','Penampilan santri akhir','Perfotoan']}
];

const LAMBANG = [ // [judul, makna, file di assets/emblem/]
 ['Ring Dasar Silver','Kemurnian, keteguhan, dan integritas; elegan namun rendah hati.','ring.png'],
 ['Bumi','Wawasan global dalam bingkai nilai Islam, berdakwah dan berkiprah di segala bidang.','bumi.png'],
 ['Mahkota Lafadz Allah','Ketauhidan; memancarkan sifat-sifat Allah dalam akhlak insani.','mahkota.png'],
 ['Syahadat & Graduate 2027','Keteguhan iman dan harapan menjadi alumni yang husnul khatimah.','syahadat.png'],
 ['5 Permata','Rukun Islam yang ditaati, dijadikan landasan, dan diamalkan.','permata.png'],
 ['Al-Qur’an, Hadis & Pena','Melanjutkan tradisi keilmuan Islam dengan tulus dan ikhlas.','pena.png'],
 ['Kitab Terbuka & Lafadz Muhammad','Hidup berlandaskan syariat yang dibawa Nabi ﷺ melalui penjelasan ulama salih.','kitab.png'],
 ['Ikatan Kain Silver','Asas kukuh; Credence sebagai generasi perekat umat.','ikatan.png'],
 ['Bendera & Emblem DEI','Nilai-nilai pondok diamalkan di mana dan kapan pun.','bendera.png']
];

/* [kelompok, jabatan, nama]  kelompok: p=Pembimbing, i=Staf Angkatan, d=Divisi */
const PERSONIL = [
  ['p','Pembimbing','Dr. Encep Ichlasul Rahmatullah, M.Pd.'],['p','Pembimbing','Alamul Huda'],['p','Pembimbing','Miftahul Uyun, Lc.'],['p','Pembimbing','Anlika Adzra Nabila'],
['i','Ketua','Sakhiy Barraq Nabil'],['i','Ketua','Anggun Kartika'],
 ['i','Sekretaris','Shada Hanin Diva'],['i','Sekretaris','Najla Agistin'],
 ['i','Bendahara','Khofy Aqila Pranaja'],['i','Bendahara','Siti Nur Inayah'],
 ['d','Dekorasi','Fauzan Syahril Ramdhani'],['d','Dekorasi','Miftah Faris'],['d','Dekorasi','Indi Rifahiyatul Kamala'],['d','Dekorasi','Desi Kurnia Sari Harahap'],
 ['d','Humas','Muhammad Raihan'],['d','Humas','Fadhil Rahmatullah Hadi'],['d','Humas','Ashita Shofina Rachman'],['d','Humas','Izy Risalah'],['d','Humas','Chelsea Lintang Alfajni'],
 ['d','Kegiatan & Acara','Abdullah Al Muchin'],['d','Kegiatan & Acara','Rifat Arasy Alfurqon'],['d','Kegiatan & Acara','Alif Daffa Apriyansyah'],['d','Kegiatan & Acara','Muhammad Raka Subarna'],['d','Kegiatan & Acara','Syafina Addina Fithri'],['d','Kegiatan & Acara','Azkiyatunnisa Aisy'],
 ['d','Konsumsi','Agni Safitri'],['d','Konsumsi','Latifatul Insaniyah']
];
const TAB_PERSONIL = [['all','Semua'],['p','Pembimbing'],['i','Staf Angkatan'],['d','Divisi']];
const WARNA_LED = [['Biru','#4C8DFF','#9CC2FF'],['Es','#9CC2FF','#EAF1FF'],['Indigo','#7C8CFF','#B8A8FF'],['Aqua','#4CC9FF','#9CF0FF']];

/* ============ LOGIKA TAMPILAN ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const slug = n => n.toLowerCase().replace(/,.*$/, '').replace(/\b(drs|dr|k\.h)\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ini = n => n.replace(/^(drs|dr)\.\s*|k\.h\.\s*/gi, '').split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const KAT = { p: 'Pembimbing', i: 'Staf Angkatan', d: 'Divisi' };
const riwayat = u => { try { history.replaceState(null, '', u); } catch (e) {} };

/* Ikon tombol (SVG garis) */
const IK = { kal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>', bagi: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4"/>', buka: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>', wa: '<path d="M3 21l1.6-5A8.5 8.5 0 1 1 8 19.4z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>' };
const ik = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[n]}</svg>`;

/* Bagian "Kegiatan Lainnya" disembunyikan selama link.js masih kosong */
if (!(typeof LINK_LAINNYA !== 'undefined' && LINK_LAINNYA.length)) {
  const s = $('#lainnya'); if (s) s.remove();
  }

/* Menu mobile */
(function menu() {
  const nav = $('#nav'), b = $('#burger');
  const tutup = () => { nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Buka menu'); };
  b.onclick = e => { e.stopPropagation(); const o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Tutup menu' : 'Buka menu'); };
  $$('#menu a').forEach(a => a.addEventListener('click', tutup));
  addEventListener('click', e => { if (!nav.contains(e.target)) tutup(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
  matchMedia('(min-width:761px)').addEventListener('change', tutup);
})();

/* LED: warna & lampu berjalan */
(function leds() {
  const box = $('#leds'), root = document.documentElement.style;
  const set = i => {
    const [, a, b] = WARNA_LED[i]; root.setProperty('--led', a); root.setProperty('--led2', b);
    [...box.children].forEach((x, k) => { x.classList.toggle('on', k === i); x.setAttribute('aria-pressed', k === i); });
    try { localStorage.setItem('led', i); } catch (e) {}
  };
  WARNA_LED.forEach(([nm, c], i) => {
    const b = el('button'); b.type = 'button'; b.style.setProperty('--c', c); b.title = 'LED ' + nm; b.setAttribute('aria-label', 'LED ' + nm);
    b.onclick = () => set(i); box.appendChild(b);
  });
  let s = 0; try { s = +localStorage.getItem('led') || 0; } catch (e) {}
  set(WARNA_LED[s] ? s : 0);
  const bl = $('#bulbs'), n = 0;
  for (let i = 0; i < n; i++) { const d = el('i'); d.style.animationDelay = (i * .13) + 's'; bl.appendChild(d); }
})();

/* Cahaya mengikuti kursor (hanya mouse, dibatasi per frame) + sorotan kartu */
(function kursor() {
  const g = $('#glow'); let gx = 0, gy = 0, w = false;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    gx = e.clientX; gy = e.clientY;
    if (!w) { w = true; requestAnimationFrame(() => { w = false; g.classList.add('on'); g.style.transform = `translate(${gx}px,${gy}px) translate(-50%,-50%)`; }); }
    const c = e.target.closest && e.target.closest('.card');
    if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
  });
})();

/* ===== Waktu (selalu WIB, bukan jam perangkat) ===== */
const at = (d, h) => new Date(`${d}T${h}+07:00`);
const status = a => at(a.e, '23:59:59') < new Date() ? 'done' : at(a.s, '00:00:00') <= new Date() ? 'now' : '';
const nextIdx = ACARA.findIndex(a => status(a) !== 'done');
const selesaiN = ACARA.filter(a => status(a) === 'done').length;
const pecah = s => { const [y, m, d] = s.split('-').map(Number); return { y, m: m - 1, d }; };

/* ===== Kalender (.ics) ===== */
const pad = n => String(n).padStart(2, '0');
const hariBerikut = s => { const { y, m, d } = pecah(s), t = new Date(Date.UTC(y, m, d + 1)); return t.getUTCFullYear() + pad(t.getUTCMonth() + 1) + pad(t.getUTCDate()); };
const escI = t => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const lipat = l => l.length <= 60 ? l : l.match(/.{1,60}/g).join('\r\n ');
function unduhICS(list, nama) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const ev = a => ['BEGIN:VEVENT', `UID:${a.id}@credence-generation`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${a.s.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${hariBerikut(a.e)}`,
    `SUMMARY:${escI(a.n)}`, `DESCRIPTION:${escI(a.t + '. ' + a.desc)}`, 'END:VEVENT'];
  const baris = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Credence Generation//ID', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Credence Generation', ...list.flatMap(ev), 'END:VCALENDAR'];
  const u = URL.createObjectURL(new Blob([baris.map(lipat).join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  const a = el('a'); a.href = u; a.download = nama; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1500);
}
$('#ics-all').onclick = () => unduhICS(ACARA, 'jadwal-credence-generation.ics');
$('#ics-all').insertAdjacentHTML('afterbegin', ik('kal'));

let tt;
function toast(m, ms = 5000) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), ms); }
function bagikan(a) {
  const url = location.href.split('#')[0] + '#k-' + a.id;
  if (navigator.share) navigator.share({ title: a.n + ' · Credence Generation', text: a.t, url }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Tautan kegiatan disalin'), () => toast(url));
  else toast(url);
}

/* ===== Linimasa kegiatan ===== */
(function linimasa() {
  const tl = $('#timeline');
  ACARA.forEach((a, i) => {
    const st = status(a), ev = el('div', 'ev ' + st);
    ev.tabIndex = 0; ev.setAttribute('role', 'button'); ev.setAttribute('aria-label', `${a.n}, ${a.d}. Buka detail`);
    ev.innerHTML = `<span class="node"></span><div class="card"><span class="no">${String(i + 1).padStart(2, '0')}</span>
      <h3>${a.n}${st === 'now' ? '<span class="st">Berlangsung</span>' : i === nextIdx ? '<span class="st">Berikutnya</span>' : ''}</h3>
      <span class="dt">${a.d}</span><p class="tg">${a.t}</p><span class="more">Lihat detail ${ik('arrow')}</span></div>`;
    ev.onclick = () => openModal(a, i, ev);
    ev.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(a, i, ev); } };
    tl.appendChild(ev);
  });
  const n = ACARA.length;
  $('#prog').innerHTML = `<p><b>${selesaiN}</b> dari ${n} kegiatan telah selesai</p><div class="pbar" role="progressbar" aria-label="Progres kegiatan" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${selesaiN}"><i style="width:${selesaiN / n * 100}%"></i></div>`;
})();

/* ===== Hitung mundur (struktur dibuat sekali, hanya angka yang diperbarui) ===== */
(function countdown() {
  const box = $('#count'), a = ACARA[nextIdx];
  if (!a) { box.innerHTML = '<p class="nx">Seluruh rangkaian kegiatan telah selesai. <b>Barakallah!</b></p>'; return; }
  const sasaran = at(a.s, '07:00:00'), unit = [[864e5, 'Hari'], [36e5, 'Jam'], [6e4, 'Menit'], [1e3, 'Detik']];
  box.innerHTML = `<p class="nx">Menuju <b>${a.n}</b></p>` + unit.map(([, l]) => `<div><strong>00</strong><span>${l}</span></div>`).join('');
  const angka = $$('strong', box); let t;
  const tick = () => {
    const d = sasaran - new Date();
    if (d <= 0) { clearInterval(t); box.innerHTML = `<p class="nx">Sedang berlangsung: <b>${a.n}</b></p>`; return; }
    angka.forEach((n, k) => { const s = String(Math.floor(d / unit[k][0]) % (k === 0 ? 1e4 : k === 1 ? 24 : 60)).padStart(2, '0'); if (n.textContent !== s) n.textContent = s; });
  };
  t = setInterval(tick, 1000); tick();
})();

/* ===== Maskot pemandu: membuka kegiatan berikutnya ===== */
(function pemandu() {
  const b = $('#pemandu'), t = $('#bubble'), a = ACARA[nextIdx];
  if (!a) { t.textContent = 'Barakallah, semua kegiatan telah selesai'; b.disabled = true; b.style.cursor = 'default'; return; }
  t.textContent = 'Kegiatan berikutnya: ' + a.n;
  b.setAttribute('aria-label', 'Buka detail kegiatan berikutnya: ' + a.n);
  b.onclick = () => openModal(a, nextIdx, b);
})();

/* ===== Modal + galeri ===== */
const modal = $('#modal'), lb = $('#lb'), LATAR = ['.nav', 'main', '.foot', '.rail', '.music', '.bulbs', '.lompat'];
const inertkan = (on, daftar = LATAR) => daftar.forEach(s => $$(s).forEach(n => { n.inert = !!on; }));
let fokusAsal = null, lbAsal = null, lbDaftar = [], lbIdx = 0, lbJudul = '';

/* Foto: coba jpg/jpeg/png/webp. Format yang berhasil diingat agar permintaan gagal seminimal mungkin. */
const EKS = ['jpg', 'jpeg', 'png', 'webp'], ekOK = {};
function gambar(base, alt, gagal, klik, o = {}) {
  const im = new Image(); im.alt = alt; im.decoding = 'async'; let u = EKS, k = 0;
  const coba = () => {
    if (k < u.length) { im.dataset.e = u[k]; im.src = `${base}.${u[k++]}`; return; }
    const g = gagal(); g ? im.replaceWith(g) : im.remove();
  };
  im.onload = () => { if (o.grup) ekOK[o.grup] = im.dataset.e; };
  im.onerror = coba;
  if (klik) im.onclick = () => klik(im.src);
  im.mulai = () => { u = o.grup && ekOK[o.grup] ? [ekOK[o.grup], ...EKS.filter(x => x !== ekOK[o.grup])] : EKS; k = 0; coba(); };
  if (!o.tunda) im.mulai();
  return im;
}
function galeri(a, gal) {
  const imgs = [];
  for (let n = 1; n <= GALERI_JUMLAH; n++) {
    const im = gambar(`assets/galeri/${a.id}-${n}`, `${a.n} — foto ${n}`,
      () => { if (n === 1) gal.replaceWith(el('p', 'slot', 'Foto kegiatan ini akan segera ditambahkan.')); return null; }, null, { grup: 'galeri', tunda: true });
    im.addEventListener('load', () => { im.tabIndex = 0; im.setAttribute('role', 'button'); im.setAttribute('aria-label', 'Perbesar: ' + im.alt); }, { once: true });
    im.onclick = () => bukaLb(im, a);
    im.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bukaLb(im, a); } };
    gal.appendChild(im); imgs.push(im);
  }
  /* foto 1 dicoba dulu; bila tidak ada, seluruh galeri diganti pesan (maks. 4 permintaan) */
  imgs[0].addEventListener('load', () => imgs.slice(1).forEach(x => x.mulai()), { once: true });
  imgs[0].mulai();
}
function bukaLb(im, a) {
  lbDaftar = $$('img', im.parentNode).filter(x => x.complete && x.naturalWidth);
  lbIdx = Math.max(0, lbDaftar.indexOf(im)); lbAsal = im; lbJudul = a.n; tampilLb(); show(lb, 1);
}
function tampilLb() {
  const im = lbDaftar[lbIdx], v = $('img', lb); v.src = im.currentSrc || im.src; v.alt = im.alt;
  $('p', lb).textContent = `${lbJudul} · ${lbIdx + 1}/${lbDaftar.length}`;
  $('#lb-prev').hidden = $('#lb-next').hidden = lbDaftar.length < 2;
}
const lbGeser = d => { lbIdx = (lbIdx + d + lbDaftar.length) % lbDaftar.length; tampilLb(); };

function openModal(a, i, asal) {
  fokusAsal = asal || document.activeElement;
  $('#m-body').innerHTML = `<span class="dt">KEGIATAN ${String(i + 1).padStart(2, '0')} · ${a.d} · ${a.h}</span><h2 id="m-title">${a.n}</h2>
    <p class="tg">${a.t}</p><p style="margin-top:14px">${a.desc}</p>
    <div class="aksi"><button class="go" id="m-cal" type="button">${ik('kal')}Tambah ke kalender</button><button class="go sec" id="m-share" type="button">${ik('bagi')}Bagikan</button></div>
    <h4>Tujuan &amp; Target</h4><ul>${a.tj.map(x => `<li>${x}</li>`).join('')}</ul>
    <h4>Inti Agenda</h4><div class="chips">${a.ag.map(x => `<span>${x}</span>`).join('')}</div>
    <h4>Hasil yang Diharapkan</h4><p>${a.hasil}</p>
    <h4>Penanggung Jawab</h4><div class="chips">${a.pj.map(x => `<span>${x}</span>`).join('')}</div>
    <h4>Galeri</h4>`;
  const gal = el('div', 'gal'); $('#m-body').appendChild(gal);
  $('#m-cal').onclick = () => unduhICS([a], a.id + '.ics');
  $('#m-share').onclick = () => bagikan(a);
  show(modal, 1); modal.scrollTop = 0; riwayat('#k-' + a.id);
  galeri(a, gal);
}
function show(m, on) {
  if (m.classList.contains('open') === !!on) return;
  m.classList.toggle('open', !!on); m.setAttribute('aria-hidden', !on);
  if (m === modal) {
    document.body.style.overflow = on ? 'hidden' : ''; inertkan(on);
    if (on) setTimeout(() => $('#m-close').focus({ preventScroll: true }), 30);
    else { riwayat(location.pathname + location.search); if (fokusAsal && fokusAsal.isConnected) fokusAsal.focus({ preventScroll: true }); }
  } else {
    modal.inert = !!on;
    if (on) setTimeout(() => $('#lb-close').focus({ preventScroll: true }), 30);
    else if (lbAsal && lbAsal.isConnected) lbAsal.focus({ preventScroll: true });
  }
}
$('#m-close').onclick = () => show(modal, 0);
modal.onclick = e => { if (e.target === modal) show(modal, 0); };
$('#lb-close').onclick = () => show(lb, 0);
$('#lb-prev').onclick = () => lbGeser(-1);
$('#lb-next').onclick = () => lbGeser(1);
lb.onclick = e => { if (!e.target.closest('button')) show(lb, 0); };
addEventListener('keydown', e => {
  const buka = lb.classList.contains('open') ? lb : modal.classList.contains('open') ? modal : null;
  if (!buka) return;
  if (e.key === 'Escape') show(buka, 0);
  else if (buka === lb && e.key === 'ArrowLeft') lbGeser(-1);
  else if (buka === lb && e.key === 'ArrowRight') lbGeser(1);
});
function bukaDariHash() {
  const m = location.hash.match(/^#k-(.+)$/); if (!m) return;
  const i = ACARA.findIndex(a => a.id === m[1]); if (i >= 0 && !modal.classList.contains('open')) openModal(ACARA[i], i);
}
addEventListener('hashchange', bukaDariHash);

/* ===== Personalia (dikelompokkan, foto dimuat saat terlihat) ===== */
const fotoPeta = {};
const ioFoto = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ioFoto.unobserve(e.target); if (e.target._mulai) e.target._mulai(); } }), { rootMargin: '300px' });
function foto(ph, s, nm) {
  if (fotoPeta[s] === false) return;
  if (fotoPeta[s]) { const im = new Image(); im.alt = nm; im.decoding = 'async'; im.src = fotoPeta[s]; ph.replaceChildren(im); return; }
  const im = gambar(`assets/personalia/${s}`, nm, () => { fotoPeta[s] = false; return null; }, null, { grup: 'personil', tunda: true });
  im.addEventListener('load', () => { fotoPeta[s] = im.src; ph.replaceChildren(im); }, { once: true });
  ph._mulai = () => im.mulai(); ioFoto.observe(ph);
}
function renderPeople(k) {
  const box = $('#people'); box.innerHTML = ''; let kat = '', role = '';
  PERSONIL.filter(p => k === 'all' || p[0] === k).forEach(([g, r, nm]) => {
    if (k === 'all' && g !== kat) box.appendChild(el('h3', 'pg', KAT[g]));
    if (g === 'd' && (g !== kat || r !== role)) box.appendChild(el('h4', 'pr', r));
    kat = g; role = r;
    const c = el('div', 'pp'), ph = el('div', 'ph');
    ph.appendChild(el('div', 'ini', ini(nm))); foto(ph, slug(nm), nm);
    c.append(ph, el('h4', '', nm)); if (g !== 'd') c.append(el('small', '', r));
    box.appendChild(c);
  });
}
TAB_PERSONIL.forEach(([k, l], i) => {
  const b = el('button', i ? '' : 'on', l); b.type = 'button'; b.setAttribute('aria-pressed', !i);
  b.onclick = () => { $$('#tabs button').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); renderPeople(k); };
  $('#tabs').appendChild(b);
});
renderPeople('all');

/* ===== Memories: foto per kegiatan + video ===== */
(function memories() {
  const tabs = $('#mem-tabs'), box = $('#mem-foto');
  const pilih = k => {
    $$('button', tabs).forEach((b, i) => { const on = i === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    box.innerHTML = '';
    if (k === 0) {
      const g = el('div', 'mcov');
      ACARA.forEach((a, i) => {
        const c = el('button', 'mc'); c.type = 'button'; c.setAttribute('aria-label', 'Lihat foto ' + a.n);
        c.append(el('span', '', a.n)); c.onclick = () => { pilih(i + 1); tabs.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); };
        const im = gambar(`assets/galeri/${a.id}-1`, '', () => null, null, { grup: 'galeri', tunda: true });
        im.addEventListener('load', () => c.prepend(im), { once: true });
        c._mulai = () => im.mulai(); ioFoto.observe(c); g.appendChild(c);
      });
      box.appendChild(g); return;
    }
    const a = ACARA[k - 1], w = el('div', 'gw');
    const bar = el('div', 'mbar', `<h4>${a.n} · ${a.d}</h4>`), b = el('button', 'go', ik('arrow') + 'Buka detail kegiatan'); b.type = 'button'; b.onclick = () => openModal(a, k - 1, b); bar.appendChild(b);
    const gal = el('div', 'gal'); w.appendChild(gal); box.append(bar, w); galeri(a, gal);
  };
  [['Semua']].concat(ACARA.map(a => [a.n])).forEach(([l], i) => {
    const b = el('button', i ? '' : 'on', l); b.type = 'button'; b.setAttribute('aria-pressed', !i); b.onclick = () => pilih(i); tabs.appendChild(b);
  });
  pilih(0);
  const vb = $('#mem-video'), V = typeof VIDEO_KENANGAN === 'undefined' ? [] : VIDEO_KENANGAN.filter(v => v.url);
  if (!V.length) { vb.appendChild(el('p', 'slot kosong', 'Video kegiatan akan segera ditambahkan.')); return; }
  V.forEach(v => {
    const yt = v.url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/), c = el('figure', 'vid');
    if (yt) { const f = el('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + yt[1]; f.loading = 'lazy'; f.title = v.judul || 'Video'; f.allowFullscreen = true; f.allow = 'encrypted-media; picture-in-picture'; c.appendChild(f); }
    else { const m = el('video'); m.src = v.url; m.controls = true; m.preload = 'none'; m.playsInline = true; c.appendChild(m); }
    if (v.judul) c.appendChild(el('p', '', v.judul)); vb.appendChild(c);
  });
})();

/* ===== Our Legacy ===== */
(function legacy() {
  const W = typeof WARISAN_NILAI === 'undefined' ? [] : WARISAN_NILAI, C = typeof CAPAIAN_ANGKATAN === 'undefined' ? [] : CAPAIAN_ANGKATAN, P = typeof PESAN_ANGKATAN === 'undefined' ? [] : PESAN_ANGKATAN;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isi = (id, d, f, kosong) => { const b = $(id); if (!d.length) { b.appendChild(el('p', 'slot kosong', kosong)); return; } d.forEach(x => b.appendChild(f(x))); };
  isi('#warisan', W, ([t, k]) => el('article', 'card', `<h3>${esc(t)}</h3><p>${esc(k)}</p>`), 'Warisan nilai akan segera ditambahkan.');
  isi('#capaian', C, x => el('article', 'card', `<h3>${esc(x.judul)}</h3><p>${esc(x.ket || '')}</p>`), 'Pencapaian angkatan akan segera ditambahkan.');
  isi('#pesan', P, x => el('article', 'card pesan', `<p class="isi">“${esc(x.pesan)}”</p><small>${esc(x.dari || '')}</small>`), 'Pesan angkatan akan segera ditambahkan.');
})();

/* ===== Latar bintang bergerak (kecepatan tetap, tidak terpengaruh scroll; berhenti saat tab tersembunyi) ===== */
(function bintang() {
  const c = $('#stars'), x = c.getContext('2d');
  let W = 0, H = 0, S = [], D = [], sh = [], lt = 0, raf;
  const mk = () => ({ x: (Math.random() - .5) * 2, y: (Math.random() - .5) * 2, z: Math.random() * .98 + .02, c: ['#fff', '#fff', '#CFE0FF', '#9CC2FF'][Math.random() * 4 | 0] });
  const titik = () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + .3, p: Math.random() * 6.3, s: Math.random() * 1.5 + .5 });
  const rs = () => {
    const baru = innerWidth !== W;
    if (!baru && Math.abs(innerHeight - H) < 150) return; /* abaikan perubahan kecil (bar alamat HP) */
    W = c.width = innerWidth; H = c.height = innerHeight;
    if (baru) { S = Array.from({ length: Math.round(Math.min(260, W / 5)) }, mk); D = Array.from({ length: Math.round(Math.min(220, W / 6)) }, titik); }
  };
  rs(); addEventListener('resize', rs);
  setInterval(() => { if (!RM && !document.hidden && sh.length < 2) sh.push({ x: Math.random() * W * .7, y: Math.random() * H * .5, l: 0 }); }, 5200);
  const f = t => {
    const dt = Math.min(64, t - (lt || t)) / 16.67; lt = t;
    const sp = RM ? 0 : .0009, cx = W / 2, cy = H / 2;
    x.clearRect(0, 0, W, H); x.fillStyle = '#fff';
    for (const d of D) { x.globalAlpha = .25 + .55 * Math.abs(Math.sin(d.p + (RM ? 0 : t / 1000 * d.s))); x.beginPath(); x.arc(d.x * W, d.y * H, d.r, 0, 6.3); x.fill(); }
    for (const s of S) {
      s.z -= sp * dt * (1.3 - s.z * .6);
      const px = cx + s.x / s.z * cx * .5, py = cy + s.y / s.z * cy * .5;
      if (s.z <= .02 || Math.abs(px - cx) > cx * 1.15 || Math.abs(py - cy) > cy * 1.15) { Object.assign(s, mk(), { z: 1 }); continue; }
      x.globalAlpha = Math.min(1, (1 - s.z) * 1.3 + .15); x.fillStyle = s.c; x.beginPath(); x.arc(px, py, (1 - s.z) * 1.5 + .35, 0, 6.3); x.fill();
    }
    x.globalAlpha = 1;
    for (let i = sh.length - 1; i >= 0; i--) {
      const q = sh[i], px = q.x + ++q.l * 14, py = q.y + q.l * 6, g = x.createLinearGradient(px - 90, py - 38, px, py);
      g.addColorStop(0, 'rgba(156,194,255,0)'); g.addColorStop(1, '#fff'); x.strokeStyle = g; x.lineWidth = 2; x.beginPath(); x.moveTo(px - 90, py - 38); x.lineTo(px, py); x.stroke();
      if (px > W + 100 || py > H + 100) sh.splice(i, 1);
    }
    raf = requestAnimationFrame(f);
  };
  raf = requestAnimationFrame(f);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else { lt = 0; raf = requestAnimationFrame(f); } });
})();

/* ===== Titik navigasi samping + penanda menu aktif ===== */
(function titikNavigasi() {
  const rail = $('#rail'), SEKTOR = [['top', 'Home'], ['about', 'About'], ['journey', 'Journey'], ['members', 'Members'], ['memories', 'Memories'], ['events', 'Events'], ['legacy', 'Legacy']].filter(([id]) => id === 'top' || $('#' + id));
  SEKTOR.forEach(([id, l], i) => { const a = el('a', i ? '' : 'on'); a.href = '#' + id; a.dataset.l = l; a.setAttribute('aria-label', l); rail.appendChild(a); });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = '#' + (e.target.id || 'top');
    [...rail.children].forEach(a => a.classList.toggle('on', a.hash === id));
    $$('#menu a').forEach(a => a.classList.toggle('on', a.hash === id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.hero,.sec').forEach(n => io.observe(n));
})();

/* ===== Filosofi lambang ===== */
LAMBANG.forEach(([t, d, f], i) => {
  const c = el('article', 'em', `<div class="eb"><img src="assets/emblem/${f}" alt="${t}" loading="lazy" decoding="async"></div><h4>${t}</h4><p>${d}</p>`);
  c.firstChild.style.animationDelay = -i * .8 + 's'; $('#lambang').appendChild(c);
});
(function slider() {
  const tr = $('#lambang'), car = tr.parentNode, step = () => tr.firstElementChild.offsetWidth + 28; let t, vis = true;
  tr.tabIndex = 0; tr.setAttribute('role', 'region'); tr.setAttribute('aria-label', 'Filosofi lambang, geser untuk melihat semuanya');
  const next = () => tr.scrollLeft + tr.clientWidth + 6 >= tr.scrollWidth ? tr.scrollTo({ left: 0, behavior: 'smooth' }) : tr.scrollBy({ left: step(), behavior: 'smooth' });
  const stop = () => clearInterval(t);
  const run = () => { stop(); if (RM || document.hidden || !vis) return; t = setInterval(next, 3200); };
  new IntersectionObserver(e => { vis = e[0].isIntersecting; vis ? run() : stop(); }).observe(car);
  ['pointerenter', 'focusin', 'touchstart'].forEach(ev => car.addEventListener(ev, stop, { passive: true }));
  ['pointerleave', 'focusout', 'touchend'].forEach(ev => car.addEventListener(ev, run, { passive: true }));
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : run());
  $('#next').onclick = () => { next(); run(); }; $('#prev').onclick = () => { tr.scrollBy({ left: -step(), behavior: 'smooth' }); run(); };
})();

/* ===== Jadwal ===== */
(function jadwal() {
  const box = $('#jadwal-list'); let cur = '';
  ACARA.forEach((a, i) => {
    const s = pecah(a.s), e = pecah(a.e), key = BULAN[s.m] + ' ' + s.y;
    if (key !== cur) { cur = key; box.appendChild(el('h3', 'mo', key)); }
    const st = status(a), hari = Math.round((Date.UTC(e.y, e.m, e.d) - Date.UTC(s.y, s.m, s.d)) / 864e5) + 1, r = el('div', 'jr ' + st);
    r.innerHTML = `<div class="db"><b>${s.d}</b><small>${BULAN[s.m].slice(0, 3)}</small></div>
      <div class="jt"><h4>${a.n}</h4><p>${a.d} · ${hari} hari</p><p class="hj">${a.h}</p><p>PJ: ${a.pj.slice(0, 2).join(', ')}${a.pj.length > 2 ? ' dkk.' : ''}</p><span class="more">Lihat detail ${ik('arrow')}</span></div>
      <span class="chip">${st === 'done' ? 'Selesai' : st === 'now' ? 'Berlangsung' : 'Akan datang'}</span>`;
    const jt = $('.jt', r); jt.tabIndex = 0; jt.setAttribute('role', 'button'); jt.setAttribute('aria-label', `${a.n}, ${a.d}. Buka detail`);
    jt.onclick = () => openModal(a, i, jt);
    jt.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openModal(a, i, jt); } };
    box.appendChild(r);
  });
})();

/* ===== Link kegiatan lainnya (data di link.js) & kontak footer ===== */
(function lainnya() {
  const box = $('#links'); if (!box) return;
  LINK_LAINNYA.forEach(d => {
    const a = el('a', 'card lk'); a.href = d.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.append(el('h3', '', d.nama), el('p', '', d.ket || ''), el('span', 'go', ik('buka') + 'Buka web')); box.appendChild(a);
  });
})();
(function kontak() {
  const FB = [{ nama: 'Instagram', url: 'https://www.instagram.com/credence_generation/' }];
  let d = typeof KONTAK_ANGKATAN === 'undefined' ? [] : KONTAK_ANGKATAN.filter(k => k.url); if (!d.length) d = FB;
  ['#kontak', '#sosmed'].forEach(id => { const box = $(id); if (!box) return;
    d.forEach(k => { const a = el('a', 'go', ik(/insta/i.test(k.nama) ? 'ig' : /whats/i.test(k.nama) ? 'wa' : /mail/i.test(k.nama) ? 'mail' : 'buka') + k.nama); a.href = k.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', k.nama + ' Credence Generation'); box.appendChild(a); }); });
})();

$$('#about~.sec').forEach(sec => sec.before(el('div', 'orn', [0, 1, 2, 3, 4, 5, 6].map(i => `<i style="--i:${i}"></i>`).join(''))));

/* ===== Musik: menyala di ketukan pertama, volume mulai kecil lalu naik pelan ===== */
const Musik = (() => {
  const VOL_AWAL = .03, VOL_AKHIR = .5, FADE = 8000; // ubah di sini: volume awal, volume akhir, lama menaikkan (ms)
  let ctx, master, timer, step = 0, next = 0, on = false, touched = false, pakaiFile = false, fade, fileOK = true;
  const au = new Audio('assets/musik.mp3'); au.loop = true; au.preload = 'none'; au.volume = VOL_AWAL; au.onerror = () => fileOK = false;
  const pref = () => { try { return localStorage.getItem('musik'); } catch (e) { return null; } };
  const simpan = v => { try { localStorage.setItem('musik', v); } catch (e) {} };
  const P = [[50, 57, 62, 65], [46, 53, 58, 62], [53, 60, 65, 69], [48, 55, 60, 64]], hz = m => 440 * 2 ** ((m - 69) / 12), AR = [0, 1, 2, 3, 2, 1, 3, 2];
  const osc = (f, t, d, type, v, att) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; o.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.start(t); o.stop(t + d + .1);
  };
  const sched = () => { while (next < ctx.currentTime + 1) {
    const s = step % 64, c = P[Math.floor(s / 16)], i = s % 16;
    if (i === 0) { c.forEach(m => { osc(hz(m), next, 9, 'triangle', .05, 1.8); osc(hz(m) * 1.004, next, 9, 'sine', .04, 1.8); }); osc(hz(c[0] - 12), next, 6, 'sine', .22, .05); }
    if (i % 2 === 0) osc(hz(c[AR[(i / 2) % 8]] + 12), next, 1.8, 'triangle', .1, .01);
    next += .5; step++; } };
  const synth = () => {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0;
      const lp = ctx.createBiquadFilter(); lp.frequency.value = 2200; const dl = ctx.createDelay(1), fb = ctx.createGain(); dl.delayTime.value = .45; fb.gain.value = .4;
      dl.connect(fb); fb.connect(dl); master.connect(lp); master.connect(dl); dl.connect(lp); lp.connect(ctx.destination);
    }
    return Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 800))]).then(() => {
      if (ctx.state !== 'running') throw new Error('diblokir');
      const t = ctx.currentTime; next = t + .1;
      master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(.01, t); master.gain.linearRampToValueAtTime(.6, t + FADE / 1000);
      clearInterval(timer); timer = setInterval(sched, 250);
    });
  };
  const ubahFile = (ke, ms, selesai) => {
    clearInterval(fade); const dari = au.volume, t0 = performance.now();
    fade = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); au.volume = dari + (ke - dari) * k; if (k === 1) { clearInterval(fade); if (selesai) selesai(); } }, 60);
  };
  const ui = () => { const m = $('#music'); m.classList.toggle('on', on); m.setAttribute('aria-pressed', on); };
  document.addEventListener('visibilitychange', () => {
    if (!on) return;
    if (document.hidden) { if (pakaiFile) au.pause(); else if (ctx) ctx.suspend(); }
    else if (pakaiFile) au.play().catch(() => {}); else if (ctx) ctx.resume();
  });
  return {
    start() {
      if (on) return; on = true; ui();
      const gagal = () => { on = false; ui(); armAwal(); }; // diblokir browser: pasang ulang agar ketukan berikutnya bisa memulai
      const cadangan = () => { pakaiFile = false; synth().catch(gagal); };
      if (fileOK) { au.volume = VOL_AWAL; au.play().then(() => { pakaiFile = true; ubahFile(VOL_AKHIR, FADE); }).catch(e => e && e.name === 'NotAllowedError' ? gagal() : cadangan()); }
      else cadangan();
    },
    stop() {
      on = false; ui();
      if (pakaiFile) ubahFile(0, 700, () => { if (!on) au.pause(); });
      else if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, .3); setTimeout(() => { if (!on) { clearInterval(timer); ctx.suspend(); } }, 1500); }
    },
    toggle() { touched = true; on ? this.stop() : this.start(); simpan(on ? 'on' : 'off'); },
    get touched() { return touched; }, get aktif() { return on; }, get dimatikan() { return pref() === 'off'; }
  };
})();
$('#music').onclick = () => Musik.toggle();
const awal = e => {
  if (e.target.closest && e.target.closest('#music')) return;
  if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
  removeEventListener('pointerup', awal); removeEventListener('keydown', awal);
  if (!Musik.touched && !Musik.dimatikan) Musik.start();
};
function armAwal() { addEventListener('pointerup', awal); addEventListener('keydown', awal); }
armAwal();

/* ===== Kilau perak mengikuti bentuk lambang (satu loop untuk semua lambang) + miring mengikuti kursor ===== */
(function kilau() {
  const daftar = $$('.glint').map(w => {
    const im = $('img', w), c = el('canvas', 'gl'), x = c.getContext('2d'); w.appendChild(c);
    const o = { w, im, c, x, vis: true, off: Math.random() * 2000 };
    new IntersectionObserver(e => o.vis = e[0].isIntersecting).observe(w);
    const size = () => { c.width = Math.min(im.naturalWidth || 400, 520); c.height = Math.round(c.width * (im.naturalHeight || 460) / (im.naturalWidth || 400)); };
    im.complete ? size() : im.addEventListener('load', size);
    return o;
  });
  if (RM) return;
  let raf;
  const f = t => {
    for (let k = daftar.length - 1; k >= 0; k--) {
      const o = daftar[k]; if (!o.w.isConnected) { daftar.splice(k, 1); continue; }
      if (!o.vis || !o.c.width) continue;
      const { c, x, im } = o, W = c.width, H = c.height, p = (((t + o.off) % 4600) / 4600) * 1.7 - .35;
      x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
      const g = x.createLinearGradient((p - .13) * W, 0, (p + .13) * W, H * .45);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0, W, H);
    }
    raf = requestAnimationFrame(f);
  };
  raf = requestAnimationFrame(f);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(f); });
})();
(function tiltLogo() {
  const hero = $('.hero'), t = $('.tilt');
  hero.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = hero.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width - .5, my = (e.clientY - r.top) / r.height - .5; t.style.setProperty('--ry', mx * 18 + 'deg'); t.style.setProperty('--rx', -my * 12 + 'deg'); });
  hero.addEventListener('pointerleave', () => { t.style.removeProperty('--ry'); t.style.removeProperty('--rx'); });
})();

/* ===== Loading: tetap 5 detik, bisa dilewati ===== */
(function loader() {
  const L = $('#loader'), LATAR_L = ['.nav', 'main', '.foot', '.rail'];
  let selesai = false, t;
  document.body.style.overflow = 'hidden'; inertkan(true, LATAR_L);
  const tutup = () => {
    if (selesai) return; selesai = true; clearTimeout(t);
    L.classList.add('out'); document.body.style.overflow = ''; inertkan(false, LATAR_L);
    setTimeout(() => L.remove(), 900);
    bukaDariHash();
    if (!Musik.aktif && !Musik.dimatikan && !modal.classList.contains('open')) setTimeout(() => toast('Ketuk di mana saja untuk memutar musik ♪'), 700);
  };
  t = setTimeout(tutup, 5000); // durasi loading: 5 detik
  $('#skip').onclick = tutup;
})();


/* ===== Ciri khas: garis cahaya scroll + percikan permata saat klik ===== */
(function ciri() {
  const r = document.documentElement; let w = false;
  addEventListener('scroll', () => { if (w) return; w = true; requestAnimationFrame(() => { w = false; const m = r.scrollHeight - innerHeight; r.style.setProperty('--sp', (m > 0 ? scrollY / m * 100 : 0).toFixed(1) + '%'); }); }, { passive: true });
  if (RM) return;
  addEventListener('pointerdown', e => {
    for (let i = 0; i < 7; i++) {
      const p = el('i', 'spk'), a = Math.PI * 2 * i / 7 + Math.random() * .6, d = 26 + Math.random() * 28;
      p.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      document.body.appendChild(p); setTimeout(() => p.remove(), 700);
    }
  }, { passive: true });
})();

/* ===== Maskot hidup: napas, kedip, kepala mengikuti kursor, cape & tangan bergerak, banyak pose ===== */
(function maskot() {
  const mk = $('#mk'), bub = $('#bubble'), alt = $('#mk-alt'), hero = $('.hero'), tombol = $('#pemandu'); if (!mk) return;
  const dasar = bub.textContent;
  /* nama: [ucapan, durasi ms]. Pose bergambar baru: taruh assets/maskot/<nama>.webp (tunjuk, duduk, salam, kaget), otomatis dipakai. */
  const P = { semangat: ['Semangat, Credence!', 1700], lompat: ['Hop! Ayo mulai!', 1300], hormat: ['Assalamu’alaikum, selamat datang!', 2100], putar: ['Lihat armorku berkilau ✦', 1250], tengok: ['Hmm… ada kegiatan apa ya?', 2700], rayakan: ['Barakallah! 🎉', 1400] };
  const EXTRA = { tunjuk: 'Lihat ke sini!', duduk: 'Istirahat sebentar…', salam: 'Halo semuanya!', kaget: 'Eh?! Ada apa?' }, ada = [];
  Object.keys(EXTRA).forEach(n => { const im = new Image(); im.onload = () => { ada.push(n); P[n] = [EXTRA[n], 2400]; }; im.src = `assets/maskot/${n}.webp`; });
  let tm, last = '', vis = true, tidur = false, diam = 0;
  function konfeti() {
    for (let i = 0; i < 14; i++) { const k = el('i', 'kf'), a = -Math.PI * Math.random(), d = 50 + Math.random() * 70; k.style.cssText = `--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 20}px;--c:${['#fff', '#9CC2FF', '#4C8DFF', '#CFE0FF'][i % 4]}`; mk.appendChild(k); setTimeout(() => k.remove(), 1100); }
  }
  function pose(n, teks) {
    if (RM || !P[n]) return; clearTimeout(tm);
    mk.dataset.pose = 'idle'; void mk.offsetWidth; mk.classList.remove('swap');
    if (ada.includes(n)) { alt.src = `assets/maskot/${n}.webp`; mk.classList.add('swap'); }
    mk.dataset.pose = n; bub.textContent = teks || P[n][0]; if (n === 'rayakan') konfeti();
    tm = setTimeout(() => { mk.dataset.pose = 'idle'; mk.classList.remove('swap'); bub.textContent = dasar; }, P[n][1]);
  }
  new IntersectionObserver(e => { vis = e[0].isIntersecting; document.body.classList.toggle('keluar', !vis); }).observe(hero);
  /* kepala menoleh mengikuti kursor */
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || RM) return; const r = mk.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, c = v => Math.max(-8, Math.min(8, v));
    mk.style.setProperty('--hr', c(dx * 22).toFixed(1) + 'deg');
  });
  hero.addEventListener('pointerleave', () => mk.style.setProperty('--hr', '0deg'));
  tombol.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !tidur) pose('semangat'); });
  tombol.addEventListener('click', () => { if (!tidur) pose('rayakan'); });
  /* pose acak berkala */
  setInterval(() => {
    if (!vis || document.hidden || tidur || modal.classList.contains('open')) return;
    const pool = Object.keys(P).filter(k => k !== last && k !== 'rayakan'); last = pool[Math.random() * pool.length | 0]; pose(last);
  }, 7500);
  /* mengantuk bila lama diam; bangun saat disentuh */
  const bangun = () => { diam = 0; if (tidur) { tidur = false; mk.dataset.pose = 'idle'; bub.textContent = 'Hehe, aku sudah bangun! ✦'; setTimeout(() => { if (!tidur) bub.textContent = dasar; }, 1800); } };
  ['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach(ev => addEventListener(ev, bangun, { passive: true }));
  setInterval(() => { if (!RM && vis && !tidur && ++diam >= 30) { tidur = true; mk.dataset.pose = 'ngantuk'; bub.textContent = 'Zzz… ketuk aku ya'; } }, 1000);
  window.poseMaskot = pose;
})();

/* ===== Pendamping mini: ikut menemani saat menggulir, berkomentar di tiap bagian ===== */
(function pendamping() {
  const pal = $('#pal'), t = $('#pal-t'); if (!pal) return;
  const K = { about: 'Kenali filosofi kami', journey: 'Ini perjalanan kita', members: 'Kenalan sama angkatan', memories: 'Kenangan tak terlupa', events: 'Jangan lewatkan jadwalnya!', legacy: 'Warisan untuk generasi' };
  let tm, cur = '';
  pal.onclick = () => { $('#top').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
  const io = new IntersectionObserver(es => es.forEach(e => {
    const id = e.target.id; if (!e.isIntersecting || id === cur || !K[id]) return; cur = id;
    t.textContent = K[id]; pal.classList.remove('hop'); void pal.offsetWidth; pal.classList.add('say', 'hop');
    clearTimeout(tm); tm = setTimeout(() => pal.classList.remove('say'), 3400);
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('.sec').forEach(n => io.observe(n));
})();


/* ===== Pengenalan maskot (data bisa diubah lewat MASKOT di link.js) ===== */
const MK = Object.assign({
  nama: 'Watsiq', julukan: 'Penjaga Amanah Credence',
  cerita: 'Ia ksatria berarmor perak berhias permata safir, penjaga amanah angkatan Credence Generation. Ia menemani siswa akhir KMI di setiap langkah, dari Fathul Kutub hingga Haflatu Takhrij.',
  tugas: 'Menunjukkan kegiatan berikutnya (ketuk di beranda), menemani saat Anda menjelajah, dan memberi semangat.',
  ciri: [['Armor perak', 'Kemurnian, keteguhan, dan integritas.'], ['Permata safir', 'Cahaya ilmu dan lima permata rukun Islam yang diamalkan.'], ['Jubah berlambang', 'Credence sebagai generasi perekat umat yang membawa amanah ke mana pun.'], ['Kepalan tangan', 'Tekad menjadi pribadi yang kuat lagi dapat dipercaya.']]
}, typeof MASKOT === 'undefined' ? {} : MASKOT);
(function kenalan() {
  const box = $('#kenal'); if (!box) return;
  const L = (c, x = '') => `<span class="l ${c}" aria-hidden="true"><img src="assets/maskot/pemandu.webp" alt="" loading="lazy">${x}</span>`;
  box.innerHTML = `<div class="stage"><span class="mk" data-pose="idle"><span class="mk-in"><img class="base" src="assets/maskot/pemandu.webp" alt="${MK.nama}" width="620" height="816" loading="lazy">${L('cape')}${L('arm')}${L('head', '<i class="eg a"></i><i class="eg b"></i><i class="bl a"></i><i class="bl b"></i>')}</span></span><span class="mk-sh" aria-hidden="true"></span></div>
    <div><p class="jl">${MK.julukan}</p><h3>Halo, aku ${MK.nama}!</h3><p>${MK.cerita}</p>
    <ul>${MK.ciri.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ul>
    <p>${MK.tugas}</p><div class="poses"><small>Coba pose:</small></div></div>`;
  const m = $('.mk', box), DUR = { semangat: 1700, lompat: 1300, hormat: 2100, putar: 1250, tengok: 2700, rayakan: 1400 }; let t;
  Object.keys(DUR).forEach(n => {
    const b = el('button', 'go sec', n[0].toUpperCase() + n.slice(1)); b.type = 'button';
    b.onclick = () => {
      if (RM) return; clearTimeout(t); m.dataset.pose = 'idle'; void m.offsetWidth; m.dataset.pose = n;
      if (n === 'rayakan') for (let i = 0; i < 14; i++) { const k = el('i', 'kf'), a = -Math.PI * Math.random(), d = 50 + Math.random() * 70; k.style.cssText = `--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 20}px;--c:${['#fff', '#9CC2FF', '#4C8DFF', '#CFE0FF'][i % 4]}`; m.appendChild(k); setTimeout(() => k.remove(), 1100); }
      t = setTimeout(() => m.dataset.pose = 'idle', DUR[n]);
    };
    $('.poses', box).appendChild(b);
  });
})();
/* Sapaan perkenalan setelah loading (sekali per sesi) */
(function sapa() {
  try { if (sessionStorage.getItem('sapa')) return; } catch (e) {}
  let n = 0; const w = setInterval(() => {
    if ($('#loader') && ++n < 60) return; clearInterval(w);
    try { sessionStorage.setItem('sapa', 1); } catch (e) {}
    if (!window.poseMaskot) return;
    setTimeout(() => window.poseMaskot('hormat', `Halo! Aku ${MK.nama}, pemandu Credence Generation.`), 600);
    setTimeout(() => window.poseMaskot('semangat', 'Ketuk aku untuk melihat kegiatan berikutnya!'), 3400);
  }, 250);
})();
