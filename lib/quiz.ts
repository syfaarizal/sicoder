import type { Lang } from './content';

/** Jenis soal: tebak output, cari bug, atau pertanyaan konsep. */
export type QuestionKind = 'output' | 'bug' | 'concept';

export interface QuizQuestion {
  kind: QuestionKind;
  /** Pertanyaan yang ditampilkan. */
  prompt: string;
  /** Kode yang ditampilkan di atas opsi (soal tebak output & cari bug). */
  code?: string;
  /** Pilihan jawaban; tepat satu yang benar. */
  options: string[];
  /** Indeks opsi yang benar. */
  answer: number;
  /** Penjelasan kenapa jawabannya benar. */
  explain: string;
}

export interface QuizPack {
  id: string;
  title: string;
  lang: Lang;
  /** Bab materi asal, supaya kartu bisa ditautkan ke materi. */
  group: string;
  questions: QuizQuestion[];
}

/** Bank soal. Tambah paket baru dengan menambah entri di array ini. */
export const QUIZ_PACKS: QuizPack[] = [
  {
    id: 'python-variabel',
    title: 'Variabel & Tipe Data',
    lang: 'python',
    group: 'Dasar Python',
    questions: [
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nama = "Sico"\nprint("Halo", nama)',
        options: ['HaloSico', 'Halo Sico', 'Halo"nama"', 'Error: nama tidak dikenal'],
        answer: 1,
        explain:
          'print() memisahkan argumen dengan satu spasi. Karena itu hasilnya "Halo Sico", bukan "HaloSico".',
      },
      {
        kind: 'concept',
        prompt: 'Di Python, tanda "=" dipakai untuk apa?',
        options: [
          'Membandingkan dua nilai',
          'Menyimpan nilai ke dalam variabel',
          'Menjalankan perintah',
          'Menandai baris komentar',
        ],
        answer: 1,
        explain:
          'Tanda "=" adalah operator assignment: menyimpan nilai di sisi kanan ke variabel di sisi kiri. Untuk membandingkan, pakai "==".',
      },
      {
        kind: 'output',
        prompt: 'Apa tipe data dari variabel "umur" di bawah ini?',
        code: 'umur = 20',
        options: ['int', 'float', 'str', 'bool'],
        answer: 0,
        explain:
          'Angka bulat tanpa titik desimal di Python bertipe int. Float butuh titik, misalnya 20.0.',
      },
      {
        kind: 'concept',
        prompt: 'Mana yang NAMANYA valid sebagai nama variabel Python?',
        options: ['2total', 'total nilai', 'total_nilai', 'total-nilai'],
        answer: 2,
        explain:
          'Nama variabel hanya boleh berisi huruf, angka, dan garis bawah, serta tidak boleh diawali angka. Spasi dan tanda hubung tidak boleh dipakai.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print("a" * 3)',
        options: ['a a a', 'aaa', 'a3', 'Error'],
        answer: 1,
        explain:
          'Operator * pada string berarti mengulang. "a" * 3 menghasilkan "aaa", bukan "a a a".',
      },
      {
        kind: 'concept',
        prompt: 'Untuk menyimpan teks, variabelnya perlu diapiti tanda apa?',
        options: ['Kutip tunggal atau ganda', 'Kurung siku', 'Tanda kurung', 'Tidak perlu apa-apa'],
        answer: 0,
        explain:
          'String diapiti kutip: "halo" atau \'halo\' alike. Tanpa kutip, Python mengira itu nama variabel.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = 10\ny = 3\nprint(x // y)',
        options: ['3.333', '3', '13', 'Error'],
        answer: 1,
        explain:
          '// adalah pembagian bulat: 10 // 3 menghasilkan 3, bukan 3.333. Pembagian biasa memakai /.',
      },
      {
        kind: 'concept',
        prompt: 'Apa perbedaan int dan float?',
        options: [
          'int lebih besar dari float',
          'int untuk angka bulat, float untuk angka desimal',
          'int hanya untuk teks, float untuk angka',
          'Tidak ada bedanya',
        ],
        answer: 1,
        explain:
          'int menyimpan bilangan bulat (20), float menyimpan bilangan pecahan (20.5). Python otomatis mengubah int ke float saat bercampur.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(True + True)',
        options: ['True', '2', '1', 'Error'],
        answer: 1,
        explain:
          'bool di Python adalah turunan dari int: True bernilai 1 dan False bernilai 0. Jadi True + True = 2.',
      },
      {
        kind: 'concept',
        prompt: 'Bagaimana cara menulis komentar di Python?',
        options: ['# di awal baris', '// di awal baris', '<!-- -->', '/* */'],
        answer: 0,
        explain:
          'Python pakai tanda pagar (#) untuk komentar satu baris. Tanda // dan /* */ dipakai di JavaScript.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(2 ** 3)',
        options: ['8', '6', '9', 'Error'],
        answer: 0,
        explain: 'Operator ** dipakai untuk pangkat. 2 ** 3 berarti 2 dipangkatkan 3, hasilnya 8.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(10 % 3)',
        options: ['3', '1', '3.33', 'Error'],
        answer: 1,
        explain: 'Operator % adalah sisa pembagian. 10 dibagi 3 sisa 1, jadi hasilnya 1.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print("halo".upper())',
        options: ['halo', 'HALO', 'Halo', 'Error'],
        answer: 1,
        explain:
          'Method upper() mengubah semua huruf kecil jadi huruf besar dan hasilnya string baru.',
      },
      {
        kind: 'concept',
        prompt: 'Apa gunanya f-string di Python?',
        options: [
          'Menyisipkan nilai variabel ke dalam teks',
          'Membuat file baru',
          'Memformat angka jadi desimal',
          'Menjalankan kode berulang kali',
        ],
        answer: 0,
        explain:
          'f-string diawali huruf f di depan teks, lalu nilai ditulis di dalam kurung kurawal. Contohnya f"Halo {nama}".',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = 5\nx = "lima"\nprint(x)',
        options: ['5', 'lima', '5lima', 'Error'],
        answer: 1,
        explain:
          'Variabel di Python boleh diganti isinya termasuk tipenya. Baris kedua menimpa 5 dengan teks "lima".',
      },
    ],
  },
  {
    id: 'python-input',
    title: 'Input & Konversi',
    lang: 'python',
    group: 'Input dan Konversi',
    questions: [
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau pengguna mengetik 5?',
        code: 'x = input()\nprint(x * 3)',
        options: ['15', '555', '8', 'Error'],
        answer: 1,
        explain:
          'input() menghasilkan teks, jadi "5" * 3 mengulang teksnya tiga kali. Pakai int() kalau mau dikalikan.',
      },
      {
        kind: 'concept',
        prompt: 'Kenapa hasil input() selalu berupa teks?',
        options: [
          'Supaya tidak error saat diketik',
          'Karena keyboard hanya menghasilkan karakter',
          'Supaya bisa dipakai di semua bahasa',
          'Karena Python tidak punya tipe angka',
        ],
        answer: 1,
        explain:
          'Input dari keyboard memang datang sebagai deretan karakter, jadi Python menyimpannya sebagai string. Konversi ke int() atau float() dilakukan sendiri.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(int("20") + 5)',
        options: ['25', '"205"', '205', 'Error'],
        answer: 0,
        explain:
          'int("20") mengubah teks "20" menjadi angka 20, lalu 20 + 5 = 25. Tanpa int(), hasilnya error karena teks tidak bisa ditambah angka.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(float("3.5") + 1)',
        options: ['4.5', '3.51', '"3.51"', 'Error'],
        answer: 0,
        explain: 'float("3.5") menghasilkan 3.5. Ditambah 1 (yang jadi float juga) hasilnya 4.5.',
      },
      {
        kind: 'concept',
        prompt: 'Apa yang terjadi kalau program ini dijalankan?',
        code: 'print(int("abc"))',
        options: [
          'Tercetak 0',
          'Tercetak "abc"',
          'Error: ValueError',
          'Program berhenti dan meminta input lagi',
        ],
        answer: 2,
        explain:
          'Teks "abc" bukan angka valid, jadi int() melempar ValueError. Ini yang membuat kode perlu penanganan error.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = "  halo  "\nprint(x.strip())',
        options: ['  halo  ', 'halo', '"halo"', '"  halo  "'],
        answer: 1,
        explain:
          'strip() membuang spasi di awal dan akhir string. Isi di tengah tidak ikut berubah.',
      },
      {
        kind: 'concept',
        prompt: 'Untuk mengubah angka 25 menjadi teks "25", pakai apa?',
        options: ['int(25)', 'float(25)', 'str(25)', 'bool(25)'],
        answer: 2,
        explain:
          'str() mengubah nilai apa pun jadi teks. int() dan float() justru mengubah teks jadi angka.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(int("10") + int("5"))',
        options: ['105', '15', '"105"', 'Error'],
        answer: 1,
        explain:
          'Kedua teks dikonversi jadi angka dulu: 10 + 5 = 15. Kalau salah satu tidak dikonversi, Python tidak bisa menjumlahkannya.',
      },
      {
        kind: 'concept',
        prompt: 'Mana yang benar untuk membaca angka dari input()?',
        options: [
          'nama = input()',
          'umur = int(input())',
          'umur = input(int)',
          'umur = input + int',
        ],
        answer: 1,
        explain:
          'int(input()) membungkus pemanggilan input, jadi yang dikonversi adalah teks yang diketik user, bukan fungsi input-nya.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = input()\nprint(type(x).__name__)',
        options: ['int', 'float', 'str', 'bool'],
        answer: 2,
        explain:
          'input() selalu mengembalikan string, jadi typenya str. Tidak ada tipe lain yang mungkin muncul di sini.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(int("3.5"))',
        options: ['3.5', '3', 'Error: ValueError', '0'],
        answer: 2,
        explain:
          'int() hanya bisa mengubah teks yang berisi angka bulat. "3.5" punya titik desimal, jadi ValueError muncul. Pakai float() untuk kasus ini.',
      },
      {
        kind: 'concept',
        prompt: 'Kenapa isi input() perlu dibungkus int() sebelum dipakai di perhitungan?',
        options: [
          'Supaya int() otomatis menambah spasi',
          'Karena input() menghasilkan teks yang tidak bisa dihitung',
          'Supaya variabelnya kelihatan rapi',
          'Karena int() membuat program berjalan lebih cepat',
        ],
        answer: 1,
        explain:
          'Teks tidak bisa dijumlahkan dengan angka, jadi harus diubah dulu ke int() atau float() sebelum masuk ke perhitungan.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(len("halo"))',
        options: ['4', '5', 'halo', 'Error'],
        answer: 0,
        explain: 'len() menghitung jumlah karakter. Kata "halo" punya 4 huruf.',
      },
      {
        kind: 'concept',
        prompt: 'Apa gunanya method split()?',
        options: [
          'Mengubah teks menjadi daftar bagian',
          'Menghapus spasi di awal dan akhir',
          'Mengganti semua huruf jadi besar',
          'Menghitung panjang teks',
        ],
        answer: 0,
        explain:
          'split() memecah teks berdasarkan pemisah, jadi "a,b,c".split(",") menghasilkan daftar ["a", "b", "c"].',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = input()\nprint(x + "hai")',
        options: ['Error', 'hai', 'xhai', 'Teks yang diketik diikuti "hai"'],
        answer: 3,
        explain:
          'Teks + teks berarti menyambung. Jadi kalau user mengetik "satu", hasilnya "satuhai".',
      },
    ],
  },
  {
    id: 'python-if-else',
    title: 'If / Else',
    lang: 'python',
    group: 'Operator dan Kondisi',
    questions: [
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 75\nif nilai >= 80:\n    print("A")\nelse:\n    print("B")',
        options: ['A', 'B', 'A B', 'Error'],
        answer: 1,
        explain: '75 tidak memenuhi nilai >= 80, jadi cabang else yang jalan dan mencetak "B".',
      },
      {
        kind: 'concept',
        prompt: 'Kapan program mencetak "_reminder" di bawah ini?',
        code: 'nilai = 85\nif nilai >= 80:\n    print("lulus")\nelif nilai >= 70:\n    print("reminder")\nelse:\n    print("tidak")',
        options: [
          'Selalu',
          'Hanya kalau nilai di antara 70 sampai 79',
          'Hanya kalau nilai di bawah 70',
          'Tidak pernah',
        ],
        answer: 1,
        explain:
          'elif hanya dicek kalau semua kondisi sebelumnya gagal. Karena 85 sudah >= 80, cabang elif dilewati.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 50\nif nilai > 60:\n    print("A")\nelif nilai > 40:\n    print("B")\nelse:\n    print("C")',
        options: ['A', 'B', 'C', 'Tidak ada yang tercetak'],
        answer: 1,
        explain:
          '50 gagal lolos kondisi pertama, tapi lolos kondisi kedua (50 > 40), sehingga yang tercetak "B".',
      },
      {
        kind: 'concept',
        prompt: 'Kenapa "if" di Python harus diikuti indentasi?',
        options: [
          'Supaya kodenya kelihatan rapi',
          'Indentasi menentukan mana baris yang jadi bagian dari blok',
          'Indentasi menambah kecepatan program',
          'Indentasi wajib hanya di dalam fungsi',
        ],
        answer: 1,
        explain:
          'Python memakai indentasi sebagai penanda blok, sama seperti kurung kurawal di bahasa lain. Baris tanpa indentasi yang tepat dianggap di luar blok.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = 10\nif x > 5 and x < 20:\n    print("dalam")',
        options: ['dalam', 'luar', 'Tidak ada yang tercetak', 'Error'],
        answer: 0,
        explain:
          'Operator and berarti dua-duanya harus benar. 10 lebih besar dari 5 dan lebih kecil dari 20, jadi syarat terpenuhi.',
      },
      {
        kind: 'concept',
        prompt: 'Apa arti tanda "!" (bukan) di Python?',
        options: [
          'Menyatakan error',
          'Membalik nilai boolean',
          'Menandai komentar',
          'Menjalankan perintah',
        ],
        answer: 1,
        explain:
          'Operator "not" membalik nilai boolean: not True = False, not False = True. Tanda "!" dipakai di JavaScript.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 0\nif nilai:\n    print("ada")\nelse:\n    print("tidak ada")',
        options: ['ada', 'tidak ada', '0', 'Error'],
        answer: 1,
        explain:
          'Angka 0 dianggap False di Python, jadi kondisi if bernilai salah dan yang masuk cabang else.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'umur = 20\nif umur >= 17:\n    print("boleh")\nelse:\n    print("belum")',
        options: ['boleh', 'belum', '20', 'Error'],
        answer: 0,
        explain: '20 memenuhi syarat umur >= 17, jadi yang tercetak "boleh".',
      },
      {
        kind: 'concept',
        prompt: 'Mana penulisan kondisi yang benar?',
        options: ['if nilai = 10:', 'if nilai == 10:', 'if = 10 nilai:', 'if (10 == nilai:'],
        answer: 1,
        explain:
          'Perbandingan pakai dua tanda sama dengan (==). Satu tanda sama dengan itu assignment, dan kurung "(" tanpa ")" menyebabkan SyntaxError.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 72\nif nilai >= 80:\n    print("A")\nelif nilai >= 70:\n    print("B")\nelse:\n    print("C")',
        options: ['A', 'B', 'C', 'Tidak ada yang tercetak'],
        answer: 1,
        explain:
          '72 gagal di kondisi pertama (>= 80) tapi lolos di kedua (>= 70), sehingga hasilnya "B".',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 55\nif nilai > 50:\n    print("baik")',
        options: ['baik', 'kurang', 'Tidak ada yang tercetak', 'Error'],
        answer: 0,
        explain:
          'Syarat 55 > 50 terpenuhi, jadi program mencetak "baik". Tidak perlu ada else kalau hanya satu kondisi.',
      },
      {
        kind: 'concept',
        prompt: 'Mana penulisan indentasi yang benar di Python?',
        options: [
          'if x > 0:\n    print("ya")',
          'if x > 0:\nprint("ya")',
          'if x > 0: print("ya")',
          'if x > 0:\n\t print("ya")',
        ],
        answer: 0,
        explain:
          'Baris di dalam blok harus indentasi. Empat spasi adalah standarnya. Opsi terakhir memakai tab dan spasi sekaligus, yang memicu TabError.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 100\nif nilai <= 100:\n    print("buruk")\nelse:\n    print("baik")',
        options: ['baik', 'buruk', 'keduanya', 'Error'],
        answer: 1,
        explain: '100 <= 100 bernilai benar, jadi cabang if yang jalan dan mencetak "buruk".',
      },
      {
        kind: 'concept',
        prompt: 'Apa bedanya "or" dan "and" di Python?',
        options: [
          'or butuh semua syarat benar, and butuh salah satu',
          'or cukup salah satu syarat benar, and butuh semua syarat benar',
          'Keduanya sama saja',
          'or hanya untuk angka, and hanya untuk teks',
        ],
        answer: 1,
        explain:
          '"or" bernilai benar kalau minimal satu syarat benar. "and" baru bernilai benar kalau semua syaratnya benar.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 45\nif nilai < 0:\n    print("negatif")\nelif nilai == 0:\n    print("nol")\nelse:\n    print("positif")',
        options: ['negatif', 'nol', 'positif', 'Error'],
        answer: 2,
        explain:
          '45 bukan negatif dan bukan nol, jadi dua kondisi pertama gagal dan program masuk cabang else yang mencetak "positif".',
      },
    ],
  },
  {
    id: 'web-html',
    title: 'HTML',
    lang: 'web',
    group: 'HTML Dasar',
    questions: [
      {
        kind: 'concept',
        prompt: 'Tag HTML apa yang dipakai untuk judul utama halaman?',
        options: ['<title>', '<h1>', '<head>', '<header>'],
        answer: 1,
        explain:
          '<h1> adalah heading paling besar yang tampil di badan halaman. Tag <title> cuma muncul di tab browser.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang akan ditampilkan di browser?',
        code: '<p>halo</p>',
        options: ['Teks "halo"', 'Tag <p> itu sendiri', 'Kosong', 'Error'],
        answer: 0,
        explain: 'Browser merender isi tag, bukan tagnya. Tag <p> ditampilkan sebagai paragraf.',
      },
      {
        kind: 'concept',
        prompt: 'Atribut apa yang dipakai untuk memberi tahu browser bahwa ini link?',
        options: ['src', 'href', 'link', 'url'],
        answer: 1,
        explain:
          'Tag <a> memakai href untuk menentukan tujuan link, misalnya <a href="https://contoh.com">. Atribut src dipakai untuk gambar.',
      },
      {
        kind: 'concept',
        prompt: 'Struktur HTML yang benar untuk halaman web adalah?',
        options: [
          '<html><head><title>Judul</title></head><body><h1>Isi</h1></body></html>',
          '<html><body><head><h1>Isi</h1></head></body></html>',
          '<head><html><body>Isi</body></html></head>',
          '<body><html>Isi</html></body>',
        ],
        answer: 0,
        explain:
          'Urutannya: <html> jadi pembungkus, lalu <head> untuk metadata seperti <title>, lalu <body> untuk isi yang dilihat pengguna.',
      },
      {
        kind: 'output',
        prompt: 'Mana yang membuat paragraf baru?',
        code: '<p>Satu</p><p>Dua</p>',
        options: ['Satu Dua', 'Satu', 'Dua', 'Error'],
        answer: 0,
        explain:
          'Setiap <p> adalah paragraf terpisah, jadi keduanya tampil: "Satu" lalu "Dua" di baris berbeda.',
      },
      {
        kind: 'concept',
        prompt: 'Tag HTML apa yang tepat untuk membuat daftar berurutan?',
        options: ['<list>', '<ol>', '<ul>', '<dl>'],
        answer: 1,
        explain:
          '<ol> untuk daftar berurutan (1, 2, 3) dan <ul> untuk daftar tanpa nomor. <dl> untuk daftar definisi.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang terjadi kalau atribut src pada gambar salah?',
        code: '<img src="gambar.png" alt="Kucing">',
        options: [
          'Browser menampilkan teks "Kucing"',
          'Browser crash',
          'Gambar otomatis hilang tanpa jejak',
          'Error di HTML',
        ],
        answer: 0,
        explain:
          'Kalau gambar gagal dimuat, browser menampilkan teks alternatif dari atribut alt. Itu sebabnya alt selalu diisi.',
      },
      {
        kind: 'concept',
        prompt: 'Mana yang menandai bagian isi utama halaman?',
        options: ['<main>', '<body>', '<div>', '<content>'],
        answer: 0,
        explain:
          'Tag <main> menandai konten utama halaman, berguna untuk mesin pencari dan pembaca layar. <body> hanya pembungkus semua isi.',
      },
      {
        kind: 'concept',
        prompt: 'Untuk membuat input khusus email, pakai apa?',
        options: ['<input type="text">', '<input type="email">', '<input type="url">', '<email>'],
        answer: 1,
        explain:
          'type="email" memberi tampilan keyboard yang cocok di HP dan validasi kasar dari sisi browser.',
      },
      {
        kind: 'output',
        prompt: 'Mana yang benar untuk menyisipkan gambar?',
        options: [
          '<image src="a.png">',
          '<img src="a.png">',
          '<img source="a.png">',
          '<pics src="a.png">',
        ],
        answer: 1,
        explain:
          'Tag gambarnya <img>, dengan atribut src untuk lokasi file dan alt untuk teks alternatif.',
      },
      {
        kind: 'concept',
        prompt: 'Tag HTML apa yang dipakai untuk paragraf?',
        options: ['<para>', '<p>', '<paragraph>', '<text>'],
        answer: 1,
        explain: 'Tag paragraf di HTML adalah <p>, ditulis dengan satu huruf p.',
      },
      {
        kind: 'concept',
        prompt: 'Apa gunanya atribut alt pada tag <img>?',
        options: [
          'Menentukan ukuran gambar',
          'Memberi teks alternatif saat gambar gagal dimuat',
          'Menyembunyikan gambar',
          'Mengganti link gambar',
        ],
        answer: 1,
        explain:
          'alt berisi deskripsi singkat gambar. Browser menampilkannya kalau gambar gagal dimuat, dan pembaca layar membacanya untuk pengguna tunanetra.',
      },
      {
        kind: 'output',
        prompt: 'Mana penulisan tautan yang benar?',
        options: [
          '<a src="https://contoh.com">Klik</a>',
          '<a href="https://contoh.com">Klik</a>',
          '<link href="https://contoh.com">Klik</link>',
          '<a url="https://contoh.com">Klik</a>',
        ],
        answer: 1,
        explain:
          'Tag <a> memakai href untuk tujuan link. src bukan atribut yang valid di dalam <a>.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang ditampilkan browser?',
        code: '<h1>Judul</h1>\n<p>Isi paragraf</p>',
        options: [
          'Hanya "Judul"',
          'Hanya "Isi paragraf"',
          '"Judul" lalu "Isi paragraf"',
          'Keduanya dalam satu baris',
        ],
        answer: 2,
        explain:
          'h1 dan p adalah elemen blok, jadi masing-masing tampil di barisnya sendiri. h1 juga lebih besar dari p.',
      },
      {
        kind: 'concept',
        prompt: 'Tag HTML apa yang tepat untukemphasize teks dengan gaya tebal?',
        options: ['<b>', '<strong>', '<bold>', '<thick>'],
        answer: 1,
        explain:
          '<strong> dipakai untuk penekanan yang punya makna penting, bukan cuma tampilan. <b> hanya mengubah tampilan tebal.',
      },
    ],
  },
  {
    id: 'web-css',
    title: 'CSS',
    lang: 'web',
    group: 'CSS Dasar',
    questions: [
      {
        kind: 'concept',
        prompt: 'Apa yang diubah oleh deklarasi ini?',
        code: 'p { color: red; }',
        options: [
          'Warna latar belakang paragraf',
          'Warna teks paragraf',
          'Lebar paragraf',
          'Ukuran font paragraf',
        ],
        answer: 1,
        explain: 'Properti color mengatur warna teks. Warna latar belakang pakai background-color.',
      },
      {
        kind: 'output',
        prompt: 'Berapa tinggi total kotak ini?',
        code: '.kotak {\n  width: 200px;\n  height: 100px;\n  padding: 20px;\n  border: 5px solid black;\n}',
        options: ['100px', '140px', '150px', '300px'],
        answer: 2,
        explain:
          'Tinggi = 100 + padding atas 20 + bawah 20 + border atas 5 + bawah 5 = 150px. Box model menambah padding dan border ke ukuran yang diminta.',
      },
      {
        kind: 'concept',
        prompt: 'Apa perbedaan padding dan margin?',
        options: [
          'Padding di luar, margin di dalam',
          'Padding di dalam, margin di luar',
          'Keduanya sama saja',
          'Padding hanya untuk teks, margin untuk gambar',
        ],
        answer: 1,
        explain:
          'Padding memberi ruang di dalam border, margin memberi jarak antar elemen di luar border.',
      },
      {
        kind: 'output',
        prompt: 'Warna teks apa yang dipakai di sini?',
        code: '.tombol {\n  color: blue;\n}\n\np {\n  color: green;\n}',
        options: ['Biru', 'Hijau', 'Ungu', 'Hitam'],
        answer: 1,
        explain:
          'Selector p lebih spesifik karena memilih tag, sementara .tombol cuma kelas. Kalau keduanya cocok pada satu elemen, yang lebih spesifiknya menang.',
      },
      {
        kind: 'concept',
        prompt: 'Mana selector yang benar-benar menunjuk elemen di dalam div?',
        options: ['div p', 'div > p', 'div + p', 'div, p'],
        answer: 1,
        explain:
          'Tanda ">" berarti anak langsung, jadi p harus tepat di dalam div. Tanpa tanda itu, semua p di dalam div ikut kena, bahkan yang di dalam p lain.',
      },
      {
        kind: 'concept',
        prompt: 'Apa gunanya display: flex?',
        options: [
          'Membuat elemen bisa disembunyikan',
          'Menata anak elemen secara horizontal atau vertikal',
          'Memberi efekbayangan',
          'Mengubah ukuran font',
        ],
        answer: 1,
        explain:
          'display: flex mengubah elemen jadi container flex, lalu anak-anaknya ditata dengan flex-direction, justify-content, dan align-items.',
      },
      {
        kind: 'output',
        prompt: 'Mana yang membuat elemen keluar dari alur normal halaman?',
        code: '.kartu {\n  position: absolute;\n  top: 0;\n  left: 0;\n}',
        options: ['position: absolute', 'top: 0', 'left: 0', 'Semua di atas'],
        answer: 0,
        explain:
          'position: absolute melepas elemen dari alur normal, jadi elemen lain tidak bergeser. top dan left cuma menentukan posisinya.',
      },
      {
        kind: 'concept',
        prompt: 'Mana yang benar untuk memberi jarak atas 10px dan bawah 20px?',
        options: [
          'margin: 10px 20px',
          'margin: 10px 20px 10px 20px',
          'margin-top: 10px; margin-bottom: 20px',
          'padding-top: 10px; padding-bottom: 20px',
        ],
        answer: 2,
        explain:
          'margin-top dan margin-bottom ditulis terpisah karena nilainya berbeda. Cara shorthand margin: 10px 20px berarti atas-bawah 10 dan kiri-kanan 20.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang terjadi kalau elemen punya width: 100% dan padding 20px?',
        code: '.kartu {\n  width: 100%;\n  padding: 20px;\n}',
        options: [
          'Lebarnya tetap 100% dari induk',
          'Lebarnya melebihi 100% dari induk',
          'Lebarnya jadi 20px',
          'Padding diabaikan',
        ],
        answer: 1,
        explain:
          'Dengan content-box (nilai bawaan), padding menambah lebar total, jadi kotaknya melebar melewati induk. Pakai box-sizing: border-box untuk mencegah ini.',
      },
      {
        kind: 'concept',
        prompt: 'Apa yang dilakukan properti transition?',
        options: [
          'Mengubah elemen saat hover',
          'Menghaluskan perubahan nilai properti tertentu',
          'Menyembunyikan elemen',
          'Menambah halaman baru',
        ],
        answer: 1,
        explain:
          'transition menganimasikan perubahan nilai, misalnya transisi warna saat hover. Efek hover itu sendiri yang kamu tentukan lewat :hover.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang terjadi kalau elemen ini diberi display: none?',
        code: '.tersembunyi {\n  display: none;\n}',
        options: [
          'Elemen hilang sepenuhnya dari tampilan',
          'Elemen jadi transparan',
          'Elemen berubah warna',
          'Elemen tetap tampil dengan ukuran nol',
        ],
        answer: 0,
        explain:
          'display: none menghapus elemen dari alur halaman sekaligus tidak menambah ruang kosong. visibility: hidden bedanya, elemen masih menyisakan ruang.',
      },
      {
        kind: 'concept',
        prompt: 'Apa gunanya properti border-radius?',
        options: [
          'Memberi garis tepi pada elemen',
          'Membulatkan sudut-sudut border',
          'Menambahkan bayangan di bawah elemen',
          'Mengubah warna latar belakang',
        ],
        answer: 1,
        explain:
          'border-radius melengkungkan sudut border. Nilai besar membuat bentuknya jadi lingkaran, misalnya border-radius: 50%.',
      },
      {
        kind: 'output',
        prompt: 'Mana yang benar untuk memberi jarak antar elemen 16px?',
        code: '.kartu {\n  margin: 16px;\n}',
        options: [
          'margin: 16px, padding: 0px',
          'margin: 0px, padding: 16px',
          'margin: 16px, padding: 16px',
          'margin: 0px, padding: 0px',
        ],
        answer: 0,
        explain:
          'margin: 16px berarti jarak 16px di keempat sisi. Padding tetap 0 karena tidak disebut.',
      },
      {
        kind: 'concept',
        prompt: 'Apa yang dilakukan justify-content: center pada container flex?',
        options: [
          'Menengahkan anak elemen secara horizontal',
          'Menengahkan anak elemen secara vertikal',
          'Membuat anak elemen sama besar',
          'Menyusun anak elemen dalam kolom',
        ],
        answer: 0,
        explain:
          'justify-content mengatur tata letak sepanjang arah utama. Pada flex-direction: row (bawaan), center menengahkan anak secara horizontal.',
      },
      {
        kind: 'output',
        prompt: 'Berapa lebar total kotak ini dengan box-sizing: border-box?',
        code: '.kotak {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n}',
        options: ['200px', '250px', '300px', '150px'],
        answer: 0,
        explain:
          'Dengan border-box, padding dan border dihitung di dalam width yang diminta. Jadi lebar total tetap 200px, bukan 200 + 40 + 10.',
      },
    ],
  },
  {
    id: 'web-js',
    title: 'JavaScript',
    lang: 'web',
    group: 'JavaScript Dasar',
    questions: [
      {
        kind: 'output',
        prompt: 'Apa yang dicetak ke console?',
        code: 'console.log(1 + "1");',
        options: ['2', '"11"', '11', 'NaN'],
        answer: 1,
        explain:
          'JavaScript.plus dipakai untuk menyambung string kalau salah satu sisinya teks. Untuk menjumlahkan angka, konversi dulu dengan Number().',
      },
      {
        kind: 'concept',
        prompt: 'Apa perbedaan let dan const?',
        options: [
          'let nilainya bisa diubah, const tidak',
          'const hanya untuk angka',
          'let hanya untuk teks',
          'Tidak ada bedanya',
        ],
        answer: 0,
        explain:
          'let bisa diubah setelah dideklarasikan, const tidak boleh. Gunakan const kalau nilainya memang tidak perlu diganti.',
      },
      {
        kind: 'output',
        prompt: 'Apa hasilnya?',
        code: 'let x = 5;\nx += 3;\nconsole.log(x);',
        options: ['3', '5', '8', 'Error'],
        answer: 2,
        explain: 'x += 3 sama dengan x = x + 3, jadi 5 + 3 = 8.',
      },
      {
        kind: 'concept',
        prompt: 'Mana yang benar untuk memanggil fungsi?',
        options: ['fungsi()', 'call fungsi', 'fungsi', 'fungsi->()'],
        answer: 0,
        explain: 'Fungsi dipanggil dengan nama diikuti tanda kurung: fungsi().',
      },
      {
        kind: 'output',
        prompt: 'Apa yang dicetak ke console?',
        code: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',
        options: ['0 1 2', '1 2 3', '0 1 2 3', '3'],
        answer: 0,
        explain:
          'Loop mulai dari i = 0 dan berhenti sebelum i bernilai 3, jadi yang dicetak 0, 1, dan 2.',
      },
      {
        kind: 'concept',
        prompt: 'Apa yang dilakukan fungsi document.querySelector()?',
        options: [
          'Menambah elemen baru',
          'Mencari elemen pertama yang cocok dan mengembalikannya',
          'Menghapus semua elemen',
          'Mengubah isi halaman',
        ],
        answer: 1,
        explain:
          'querySelector mengembalikan elemen pertama yang cocok dengan selector CSS, atau null kalau tidak ada.',
      },
      {
        kind: 'output',
        prompt: 'Apa hasilnya?',
        code: 'const daftar = [1, 2, 3];\nconsole.log(daftar.length);',
        options: ['1', '2', '3', 'undefined'],
        answer: 2,
        explain: 'length adalah jumlah elemen di array. Array [1, 2, 3] punya 3 elemen.',
      },
      {
        kind: 'concept',
        prompt: 'Mana yang benar untuk memberi event handler pada tombol?',
        options: [
          'tombol.onclick = fungsi;',
          'tombol.setClick(fungsi);',
          'tombol.click = fungsi;',
          'tombol.event = fungsi;',
        ],
        answer: 0,
        explain:
          'onclick adalah properti event handler yang paling sering dipakai. Untuk event lain, namanya seperti onchange, oninput, atau onsubmit.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang dicetak ke console?',
        code: 'let n = 0;\nn = n + 1;\nn = n + 1;\nconsole.log(n);',
        options: ['0', '1', '2', '3'],
        answer: 2,
        explain: 'Nilai awal 0, ditambah 1 dua kali, jadi hasilnya 2.',
      },
      {
        kind: 'concept',
        prompt: 'Kenapa operator === lebih disarankan daripada ==?',
        options: [
          '== lebih lambat',
          '=== membandingkan nilai dan tipe datanya',
          '=== hanya bisa dipakai untuk angka',
          '== sudah tidak didukung browser',
        ],
        answer: 1,
        explain:
          '== melakukan konversi tipe otomatis, jadi "5" == 5 bisa bernilai benar. === membandingkan nilai dan tipe sekaligus, jadi lebih dapat diprediksi.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang dicetak ke console?',
        code: 'const daftar = [1, 2];\ndaftar.push(3);\nconsole.log(daftar);',
        options: ['[1, 2]', '[1, 2, 3]', '3', 'Error'],
        answer: 1,
        explain:
          'push() menambahkan satu elemen di akhir array dan mengembalikan array itu sendiri.Jadi daftar berisi 1, 2, dan 3.',
      },
      {
        kind: 'concept',
        prompt: 'Apa gunanya template literal (backtick) di JavaScript?',
        options: [
          'Menyisipkan nilai variabel ke dalam teks',
          'Menandai blok kode yang dikomentari',
          'Mengganti seluruh isi file',
          'Mengubah fungsi menjadi variabel',
        ],
        answer: 0,
        explain:
          'Template literal ditulis dengan backtick dan bisa menyisipkan nilai lewat ${nama}. Cocok untuk string panjang.',
      },
      {
        kind: 'output',
        prompt: 'Apa yang dicetak ke console?',
        code: 'console.log(typeof "halo");',
        options: ['text', 'string', 'str', '"halo"'],
        answer: 1,
        explain:
          'typeof mengembalikan nama tipe dalam bentuk teks. Untuk teks nilainya "string", bukan "text".',
      },
      {
        kind: 'output',
        prompt: 'Apa yang dicetak ke console?',
        code: 'function sapa(nama) {\n  return "Halo " + nama;\n}\nconsole.log(sapa("Sico"));',
        options: ['Halo', 'Halo Sico', 'Sico', 'Error'],
        answer: 1,
        explain:
          'Fungsi mengembalikan nilai dari return, jadi sapa("Sico") bernilai "Halo Sico" lalu dicetak.',
      },
      {
        kind: 'concept',
        prompt: 'Mana cara yang benar untuk memberi event handler pada tombol?',
        options: [
          'tombol.addEventListener("click", fungsi);',
          'tombol.listen("click", fungsi);',
          'tombol.on("click", fungsi);',
          'tombol.event("click", fungsi);',
        ],
        answer: 0,
        explain:
          'addEventListener adalah cara standarmodern menambah event handler, dan bisa dipakai berkali-kali pada satu elemen.',
      },
    ],
  },
];

/** Ambang kelulusan quiz, dalam persen. */
export const QUIZ_PASS_PCT = 70;

/** Berapa soal yang dipakai per percobaan. */
export const QUIZ_ATTEMPT_SIZE = 10;

/**
 * Pilih subset soal acak dari pool, sekaligus mengacak urutannya.
 * Seed dipakai supaya hasilnya tetap sama selama satu percobaan walau
 * komponen di-render ulang.
 */
export function pickQuestions(poolSize: number, attemptSize: number, seed: number): number[] {
  const pool = Array.from({ length: poolSize }, (_, i) => i);
  let a = seed >>> 0;
  const rand = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(attemptSize, poolSize));
}

export const getQuizPack = (id: string | null | undefined) =>
  QUIZ_PACKS.find((p) => p.id === id) ?? null;

/** Ringkasan jawaban satu percobaan. */
export interface QuizScore {
  /** Berapa soal yang sudah dijawab. */
  answered: number;
  /** Berapa yang dijawab benar. */
  correct: number;
  /** Persen benar terhadap jumlah soal dalam percobaan. */
  pct: number;
  /** Benar kalau persentasenya mencapai ambang kelulusan. */
  passed: boolean;
}

/**
 * Hitung skor dari jawaban yang tersimpan. `attempt` adalah indeks soal
 * yang dipakai di percobaan ini; jawaban disimpan per indeks soal asli.
 */
export function scoreOf(
  pack: QuizPack,
  answers: Record<string, number>,
  attempt: number[] | undefined,
): QuizScore {
  if (!attempt?.length) return { answered: 0, correct: 0, pct: 0, passed: false };
  let answered = 0;
  let correct = 0;
  for (const qIndex of attempt) {
    const picked = answers[qIndex];
    if (picked === undefined) continue;
    answered++;
    if (picked === pack.questions[qIndex].answer) correct++;
  }
  const pct = Math.round((correct / attempt.length) * 100);
  return { answered, correct, pct, passed: pct >= QUIZ_PASS_PCT };
}

/**_PACKS_ grouped per bahasa, dipakai di halaman daftar quiz. */
export const packsOf = (lang: Lang) => QUIZ_PACKS.filter((p) => p.lang === lang);
