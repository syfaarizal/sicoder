import type { Lang } from './content';

export type ChallengeLevel = 'Pemula' | 'Menengah' | 'Mahir';

/** Satu pengujian: ekspresi yang dievaluasi setelah kode user jalan, dan hasil yang diharapkan. */
export interface ChallengeTest {
  /** Keterangan singkat, ditampilkan di daftar hasil test. */
  label: string;
  /** Ekspresi yang dievaluasi di namespace kode user (Python) atau di halaman (Web). */
  expr: string;
  /** Hasil yang diharapkan, dibandingkan dengan string dari nilai ekspresi. */
  expect: string;
  /** Kode yang dijalankan sebelum ekspresi (bersama reset DOM), dipakai challenge Web. */
  before?: string;
}

export interface ChallengeTask {
  id: string;
  title: string;
  tags: string[];
  level: ChallengeLevel;
  xp: number;
  lang: Lang;
  /** Topik materi asal, jadi challenge bisa ditautkan ke materi. */
  lessonId: string;
  /** Pernyataan soal, ditulis sebagai teks biasa. */
  statement: string;
  /** Petunjuk kalau dibuka; memakai hint mengurangi bintang. */
  hint: string;
  /** Kode awal yang dibuka pengguna di editor. */
  files: { py?: string; html?: string; css?: string; js?: string };
  /** Contoh pemakaian, ditampilkan di panel pernyataan. */
  example?: { call: string; result: string };
  tests: ChallengeTest[];
}

/** Tantangan ngoding. Tambah challenge baru dengan menambah entri di array ini. */
export const CHALLENGE_TASKS: ChallengeTask[] = [
  {
    id: 'c-sum',
    title: 'Jumlahkan dua angka',
    tags: ['input', 'math'],
    level: 'Pemula',
    xp: 25,
    lang: 'python',
    lessonId: 'p-konversi',
    statement:
      'Buat fungsi jumlah(a, b) yang mengembalikan hasil penjumlahan dua angka. Fungsi harus menerima dua angka dan mengembalikan jumlahnya.',
    hint: 'return a + b',
    files: {
      py: 'def jumlah(a, b):\n    # kembalikan hasil penjumlahan a dan b\n    pass\n',
    },
    example: { call: 'jumlah(2, 3)', result: '5' },
    tests: [
      { label: 'jumlah(2, 3)', expr: 'str(jumlah(2, 3))', expect: '5' },
      { label: 'jumlah(10, 15)', expr: 'str(jumlah(10, 15))', expect: '25' },
      { label: 'jumlah(-4, 4)', expr: 'str(jumlah(-4, 4))', expect: '0' },
    ],
  },
  {
    id: 'c-odd',
    title: 'Ganjil atau genap',
    tags: ['kondisi'],
    level: 'Pemula',
    xp: 25,
    lang: 'python',
    lessonId: 'p-kondisi',
    statement:
      'Buat fungsi ganjil_atau_genap(n) yang mengembalikan teks "ganjil" kalau n angka ganjil, dan "genap" kalau n angka genap.',
    hint: 'Coba n % 2 == 0, lalu pilih teksnya dengan if/else.',
    files: {
      py: 'def ganjil_atau_genap(n):\n    # kembalikan "ganjil" atau "genap"\n    pass\n',
    },
    example: { call: 'ganjil_atau_genap(7)', result: '"ganjil"' },
    tests: [
      { label: 'ganjil_atau_genap(7)', expr: 'str(ganjil_atau_genap(7))', expect: 'ganjil' },
      { label: 'ganjil_atau_genap(4)', expr: 'str(ganjil_atau_genap(4))', expect: 'genap' },
      { label: 'ganjil_atau_genap(0)', expr: 'str(ganjil_atau_genap(0))', expect: 'genap' },
    ],
  },
  {
    id: 'c-reverse',
    title: 'Balik urutan kata',
    tags: ['string', 'list'],
    level: 'Pemula',
    xp: 25,
    lang: 'python',
    lessonId: 'p-str-split',
    statement:
      'Buat fungsi balik(kalimat) yang mengembalikan kalimat dengan urutan kata terbalik. Kalimat kosong harus mengembalikan string kosong.',
    hint: 'Coba split() lalu join().',
    files: {
      py: 'def balik(kalimat):\n    # kembalikan kata-kata dalam urutan terbalik\n    pass\n',
    },
    example: { call: 'balik("saya suka kode")', result: '"kode suka saya"' },
    tests: [
      {
        label: 'balik("saya suka kode")',
        expr: 'str(balik("saya suka kode"))',
        expect: 'kode suka saya',
      },
      { label: 'balik("halo")', expr: 'str(balik("halo"))', expect: 'halo' },
      { label: 'balik("")', expr: 'str(balik(""))', expect: '' },
    ],
  },
  {
    id: 'c-wordfreq',
    title: 'Hitung frekuensi kata',
    tags: ['dictionary'],
    level: 'Menengah',
    xp: 50,
    lang: 'python',
    lessonId: 'p-dict-method',
    statement:
      'Buat fungsi frekuensi_kata(kalimat) yang mengembalikan dictionary berisi jumlah kemunculan setiap kata. Huruf besar dan kecil dihitung terpisah.',
    hint: 'Pakai dictionary, lalu naikkan nilainya satu per satu kata yang ditemukan.',
    files: {
      py: 'def frekuensi_kata(kalimat):\n    # kembalikan dictionary jumlah kemunculan tiap kata\n    pass\n',
    },
    example: { call: 'frekuensi_kata("a b a")', result: "{'a': 2, 'b': 1}" },
    tests: [
      {
        label: 'frekuensi_kata("saya suka kode")',
        expr: 'str(sorted(frekuensi_kata("saya suka kode").items()))',
        expect: "[('kode', 1), ('suka', 1), ('saya', 1)]",
      },
      {
        label: 'frekuensi_kata("a a b")',
        expr: 'str(sorted(frekuensi_kata("a a b").items()))',
        expect: "[('a', 2), ('b', 1)]",
      },
    ],
  },
  {
    id: 'c-brackets',
    title: 'Cek kurung seimbang',
    tags: ['stack'],
    level: 'Mahir',
    xp: 100,
    lang: 'python',
    lessonId: 'p-scope',
    statement:
      'Buat fungsi kurung_seimbang(teks) yang mengembalikan True kalau setiap kurung buka punya pasangan kurung tutup yang benar, dan False kalau tidak. Kurung yang dipakai: (), [], {}.',
    hint: 'Simpan kurung buka yang belum tertutup di sebuah list (stack), lalu cek urutannya.',
    files: {
      py: 'def kurung_seimbang(teks):\n    # kembalikan True kalau semua kurung berpasangan\n    pass\n',
    },
    example: { call: 'kurung_seimbang("(a)[]")', result: 'True' },
    tests: [
      { label: 'kurung_seimbang("(a)[]")', expr: 'str(kurung_seimbang("(a)[]"))', expect: 'True' },
      { label: 'kurung_seimbang("(a")', expr: 'str(kurung_seimbang("(a"))', expect: 'False' },
      { label: 'kurung_seimbang("([)]")', expr: 'str(kurung_seimbang("([)]"))', expect: 'False' },
    ],
  },
  {
    id: 'c-hello',
    title: 'Cetak salam personal',
    tags: ['string', 'template'],
    level: 'Pemula',
    xp: 25,
    lang: 'web',
    lessonId: 'w-event',
    statement:
      'Buat fungsi salam(nama) di JavaScript yang mengembalikan teks "Halo, {nama}!". Teks-teksnya harus digabung, bukan ditimpa.',
    hint: 'Pakai literal template: `Halo, ${nama}!`',
    files: {
      html: '<p id="salam"></p>\n',
      css: '#salam {\n  font-family: sans-serif;\n}\n',
      js: 'function salam(nama) {\n  // kembalikan "Halo, {nama}!"\n}\n',
    },
    example: { call: 'salam("Sico")', result: '"Halo, Sico!"' },
    tests: [
      { label: 'salam("Sico")', expr: 'String(salam("Sico"))', expect: 'Halo, Sico!' },
      { label: 'salam("Budi")', expr: 'String(salam("Budi"))', expect: 'Halo, Budi!' },
      { label: 'salam("")', expr: 'String(salam(""))', expect: 'Halo, !' },
    ],
  },
  {
    id: 'c-todo',
    title: 'Daftar tugas interaktif',
    tags: ['DOM', 'event'],
    level: 'Menengah',
    xp: 50,
    lang: 'web',
    lessonId: 'w-dom-manipulasi',
    statement:
      'Buat fungsi buatDaftar(tugas) di JavaScript yang mengisi elemen <ul id="daftar"> dengan satu <li> untuk setiap tugas di dalam array tugas.',
    hint: 'Cari elemennya dengan document.querySelector, lalu pakai innerHTML atau tambah elemen <li> satu per satu.',
    files: {
      html: '<ul id="daftar"></ul>\n',
      css: '#daftar {\n  font-family: sans-serif;\n}\n',
      js: 'function buatDaftar(tugas) {\n  // isi <ul id="daftar"> dengan satu <li> per tugas\n}\n',
    },
    example: { call: 'buatDaftar(["Belajar"])', result: '1 <li> di dalam daftar' },
    tests: [
      {
        label: 'buatDaftar(["Belajar JavaScript", "Latihan"]) menambah 2 <li>',
        before: 'document.querySelector("#daftar").innerHTML = "";',
        expr:
          '(function(){ buatDaftar(["Belajar JavaScript", "Latihan"]);' +
          ' return String(document.querySelectorAll("#daftar li").length); })()',
        expect: '2',
      },
      {
        label: 'isi <li> pertama sama persis dengan teks tugas',
        before: 'document.querySelector("#daftar").innerHTML = "";',
        expr:
          '(function(){ buatDaftar(["Belajar JavaScript", "Latihan"]);' +
          ' return String(document.querySelector("#daftar li").textContent); })()',
        expect: 'Belajar JavaScript',
      },
    ],
  },
];

/** Jumlah challenge per level, dipakai untuk kartu progres. */
export const CHALLENGE_LEVELS: ChallengeLevel[] = ['Pemula', 'Menengah', 'Mahir'];

export const getChallenge = (id: string | null | undefined) =>
  CHALLENGE_TASKS.find((c) => c.id === id) ?? null;
