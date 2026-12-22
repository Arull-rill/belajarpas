// Urutan opsi tiap soal: visual, auditori, kinestetik
const Q = [
 ['Saat belajar materi baru, kamu lebih suka…','Lihat diagram atau video','Dengar penjelasan','Langsung praktik'],
 ['Cara kamu mengingat sesuatu…','Membayangkan bentuknya','Mengulang dengan suara','Mengingat yang pernah dilakukan'],
 ['Catatanmu biasanya…','Penuh warna dan mind map','Sedikit, lebih banyak menyimak','Ditulis ulang sambil coret-coret'],
 ['Waktu bosan di kelas, kamu…','Menggambar di buku','Mengobrol atau bersenandung','Gerak-gerak atau mainin pulpen'],
 ['Pakai aplikasi baru, kamu…','Lihat tangkapan layarnya','Minta dijelaskan teman','Langsung coba-coba'],
 ['Yang paling ganggu saat belajar…','Meja berantakan','Suara berisik','Duduk diam terlalu lama'],
 ['Menjelang ujian, kamu…','Baca rangkuman bergambar','Diskusi atau rekam suara','Latihan soal berulang'],
 ['Menjelaskan arah jalan, kamu…','Menggambar peta','Menjelaskan lewat kata-kata','Menunjuk atau mengantar']
];
const R = [
 ['Visual','Pakai mind map, warnai poin penting, tonton video berdiagram.'],
 ['Auditori','Jelaskan ulang materi dengan suara, rekam, dan diskusi.'],
 ['Kinestetik','Belajar sambil praktik, pakai sesi pendek, selingi gerak.']
];
const app = document.getElementById('app');
let answers = [];

function question() {
  const i = answers.length, [text, ...opts] = Q[i];
  app.innerHTML = `<progress value="${i}" max="8"></progress><p>Soal ${i + 1} dari 8</p><h2>${text}</h2>`
    + opts.map((o, t) => `<button class="btn opt" data-t="${t}">${o}</button>`).join('')
    + (i ? '<button class="btn" id="back">Kembali</button>' : '');
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    answers.push(Number(b.dataset.t));
    answers.length < 8 ? question() : lead();
  });
  if (i) document.getElementById('back').onclick = () => { answers.pop(); question(); };
}

function lead() {
  track('QuizComplete', true);
  app.innerHTML = `<h2>Hasilmu sudah siap</h2><p>Isi data dulu (dummy, tidak disimpan).</p>
  <form><input id="nama" placeholder="Nama" pattern=".*\\S.*" required><input type="email" placeholder="Email" required><button class="btn">Lihat Hasil</button></form>`;
  app.querySelector('form').onsubmit = e => {
    e.preventDefault();
    track('Lead');
    result(document.getElementById('nama').value.trim());
  };
}

function result(name) {
  const score = [0, 0, 0];
  answers.forEach(t => score[t]++);
  const max = Math.max(...score);
  // Kalau seri, tampilkan semua gaya yang skornya tertinggi
  const top = R.filter((_, t) => score[t] === max);
  app.innerHTML = '<h2 id="who"></h2>'
    + top.map(([n, tip]) => `<h3>${n}</h3><p>${tip}</p>`).join('')
    + `<p>Visual ${score[0]} · Auditori ${score[1]} · Kinestetik ${score[2]}</p><button class="btn" id="again">Ulangi Kuis</button>`;
  document.getElementById('who').textContent = `${name}, gaya belajarmu:`;
  document.getElementById('again').onclick = () => { answers = []; question(); };
}
question();
