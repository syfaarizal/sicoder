import type { QuizPack } from './quiz';
import { lessonHref } from './topics';

/** Bank soal Python. Port dari bank lama (git HEAD~) ke skema baru. */
export const PYTHON_PACKS: QuizPack[] = [
  {
    id: 'python-variabel',
    title: 'Variabel & Tipe Data',
    lang: 'python',
    lesson: { title: 'Variabel & Tipe Data', href: '/modul/python/variabel-tipe' },
    covers: [
      { label: 'Variabel: nama buat nyimpen nilai', href: lessonHref('python', 'p-variabel') },
      { label: 'Tipe data: int, float, str, bool', href: lessonHref('python', 'p-tipe') },
    ],
    questions: [
      {
        id: 'q1',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nama = "Sico"\nprint("Halo", nama)',
        options: ['HaloSico', 'Halo Sico', 'Halo"nama"', 'Error: nama tidak dikenal'],
        answer: 1,
        explanation:
          'print() memisahkan argumen dengan satu spasi. Karena itu hasilnya "Halo Sico", bukan "HaloSico".',
        review: {
          label: 'print(): nulis output ke terminal',
          href: lessonHref('python', 'p-print'),
        },
      },
      {
        id: 'q2',
        kind: 'Pilihan ganda',
        difficulty: 'sedang',
        prompt: 'Di Python, tanda "=" dipakai untuk apa?',
        options: [
          'Membandingkan dua nilai',
          'Menyimpan nilai ke dalam variabel',
          'Menjalankan perintah',
          'Menandai baris komentar',
        ],
        answer: 1,
        explanation:
          'Tanda "=" adalah operator assignment: menyimpan nilai di sisi kanan ke variabel di sisi kiri. Untuk membandingkan, pakai "==".',
        review: {
          label: 'Operator perbandingan: ==, !=, >, <',
          href: lessonHref('python', 'p-banding'),
        },
      },
      {
        id: 'q3',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa tipe data dari variabel "umur" di bawah ini?',
        code: 'umur = 20',
        options: ['int', 'float', 'str', 'bool'],
        answer: 0,
        explanation:
          'Angka bulat tanpa titik desimal di Python bertipe int. Float butuh titik, misalnya 20.0.',
        review: {
          label: 'Tipe data: int, float, str, bool',
          href: lessonHref('python', 'p-tipe'),
        },
      },
      {
        id: 'q4',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Mana yang NAMANYA valid sebagai nama variabel Python?',
        options: ['2total', 'total nilai', 'total_nilai', 'total-nilai'],
        answer: 2,
        explanation:
          'Nama variabel hanya boleh berisi huruf, angka, dan garis bawah, serta tidak boleh diawali angka. Spasi dan tanda hubung tidak boleh dipakai.',
        review: {
          label: 'Variabel: nama buat nyimpen nilai',
          href: lessonHref('python', 'p-variabel'),
        },
      },
      {
        id: 'q5',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print("a" * 3)',
        options: ['a a a', 'aaa', 'a3', 'Error'],
        answer: 1,
        explanation:
          'Operator * pada string berarti mengulang. "a" * 3 menghasilkan "aaa", bukan "a a a".',
        review: { label: 'String dan f-string', href: lessonHref('python', 'p-string') },
      },
      {
        id: 'q6',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Untuk menyimpan teks, variabelnya perlu diapiti tanda apa?',
        options: ['Kutip tunggal atau ganda', 'Kurung siku', 'Tanda kurung', 'Tidak perlu apa-apa'],
        answer: 0,
        explanation:
          'String diapiti kutip: "halo" atau \'halo\' alike. Tanpa kutip, Python mengira itu nama variabel.',
        review: { label: 'String dan f-string', href: lessonHref('python', 'p-string') },
      },
      {
        id: 'q7',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = 10\ny = 3\nprint(x // y)',
        options: ['3.333', '3', '13', 'Error'],
        answer: 1,
        explanation:
          '// adalah pembagian bulat: 10 // 3 menghasilkan 3, bukan 3.333. Pembagian biasa memakai /.',
        review: {
          label: 'Tipe data: int, float, str, bool',
          href: lessonHref('python', 'p-tipe'),
        },
      },
      {
        id: 'q8',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Apa perbedaan int dan float?',
        options: [
          'int lebih besar dari float',
          'int untuk angka bulat, float untuk angka desimal',
          'int hanya untuk teks, float untuk angka',
          'Tidak ada bedanya',
        ],
        answer: 1,
        explanation:
          'int menyimpan bilangan bulat (20), float menyimpan bilangan pecahan (20.5). Python otomatis mengubah int ke float saat bercampur.',
        review: {
          label: 'Tipe data: int, float, str, bool',
          href: lessonHref('python', 'p-tipe'),
        },
      },
      {
        id: 'q9',
        kind: 'Tebak output',
        difficulty: 'sulit',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(True + True)',
        options: ['True', '2', '1', 'Error'],
        answer: 1,
        explanation:
          'bool di Python adalah turunan dari int: True bernilai 1 dan False bernilai 0. Jadi True + True = 2.',
        review: {
          label: 'Tipe data: int, float, str, bool',
          href: lessonHref('python', 'p-tipe'),
        },
      },
      {
        id: 'q10',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Bagaimana cara menulis komentar di Python?',
        options: ['# di awal baris', '// di awal baris', '<!-- -->', '/* */'],
        answer: 0,
        explanation:
          'Python pakai tanda pagar (#) untuk komentar satu baris. Tanda // dan /* */ dipakai di JavaScript.',
        review: {
          label: 'Komentar: catatan kecil di kode',
          href: lessonHref('python', 'p-comment'),
        },
      },
      {
        id: 'q11',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(2 ** 3)',
        options: ['8', '6', '9', 'Error'],
        answer: 0,
        explanation:
          'Operator ** dipakai untuk pangkat. 2 ** 3 berarti 2 dipangkatkan 3, hasilnya 8.',
        review: {
          label: 'Tipe data: int, float, str, bool',
          href: lessonHref('python', 'p-tipe'),
        },
      },
      {
        id: 'q12',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(10 % 3)',
        options: ['3', '1', '3.33', 'Error'],
        answer: 1,
        explanation: 'Operator % adalah sisa pembagian. 10 dibagi 3 sisa 1, jadi hasilnya 1.',
        review: {
          label: 'Tipe data: int, float, str, bool',
          href: lessonHref('python', 'p-tipe'),
        },
      },
      {
        id: 'q13',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print("halo".upper())',
        options: ['halo', 'HALO', 'Halo', 'Error'],
        answer: 1,
        explanation:
          'Method upper() mengubah semua huruf kecil jadi huruf besar dan hasilnya string baru.',
        review: {
          label: 'Metode string: upper, lower, strip, title, replace',
          href: lessonHref('python', 'p-str-method'),
        },
      },
      {
        id: 'q14',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Apa gunanya f-string di Python?',
        options: [
          'Menyisipkan nilai variabel ke dalam teks',
          'Membuat file baru',
          'Memformat angka jadi desimal',
          'Menjalankan kode berulang kali',
        ],
        answer: 0,
        explanation:
          'f-string diawali huruf f di depan teks, lalu nilai ditulis di dalam kurung kurawal. Contohnya f"Halo {nama}".',
        review: { label: 'String dan f-string', href: lessonHref('python', 'p-string') },
      },
      {
        id: 'q15',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = 5\nx = "lima"\nprint(x)',
        options: ['5', 'lima', '5lima', 'Error'],
        answer: 1,
        explanation:
          'Variabel di Python boleh diganti isinya termasuk tipenya. Baris kedua menimpa 5 dengan teks "lima".',
        review: {
          label: 'Variabel: nama buat nyimpen nilai',
          href: lessonHref('python', 'p-variabel'),
        },
      },
    ],
  },
  {
    id: 'python-input',
    title: 'Input & Konversi',
    lang: 'python',
    lesson: { title: 'Input & Konversi', href: '/modul/python/input-konversi' },
    covers: [
      { label: 'input(): nanya ke pengguna', href: lessonHref('python', 'p-input') },
      {
        label: 'Konversi tipe: int(), float(), str()',
        href: lessonHref('python', 'p-konversi'),
      },
    ],
    questions: [
      {
        id: 'q1',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau pengguna mengetik 5?',
        code: 'x = input()\nprint(x * 3)',
        options: ['15', '555', '8', 'Error'],
        answer: 1,
        explanation:
          'input() menghasilkan teks, jadi "5" * 3 mengulang teksnya tiga kali. Pakai int() kalau mau dikalikan.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q2',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Kenapa hasil input() selalu berupa teks?',
        options: [
          'Supaya tidak error saat diketik',
          'Karena keyboard hanya menghasilkan karakter',
          'Supaya bisa dipakai di semua bahasa',
          'Karena Python tidak punya tipe angka',
        ],
        answer: 1,
        explanation:
          'Input dari keyboard memang datang sebagai deretan karakter, jadi Python menyimpannya sebagai string. Konversi ke int() atau float() dilakukan sendiri.',
        review: { label: 'input(): nanya ke pengguna', href: lessonHref('python', 'p-input') },
      },
      {
        id: 'q3',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(int("20") + 5)',
        options: ['25', '"205"', '205', 'Error'],
        answer: 0,
        explanation:
          'int("20") mengubah teks "20" menjadi angka 20, lalu 20 + 5 = 25. Tanpa int(), hasilnya error karena teks tidak bisa ditambah angka.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q4',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(float("3.5") + 1)',
        options: ['4.5', '3.51', '"3.51"', 'Error'],
        answer: 0,
        explanation:
          'float("3.5") menghasilkan 3.5. Ditambah 1 (yang jadi float juga) hasilnya 4.5.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q5',
        kind: 'Pilihan ganda',
        difficulty: 'sedang',
        prompt: 'Apa yang terjadi kalau program ini dijalankan?',
        code: 'print(int("abc"))',
        options: [
          'Tercetak 0',
          'Tercetak "abc"',
          'Error: ValueError',
          'Program berhenti dan meminta input lagi',
        ],
        answer: 2,
        explanation:
          'Teks "abc" bukan angka valid, jadi int() melempar ValueError. Ini yang membuat kode perlu penanganan error.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q6',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = "  halo  "\nprint(x.strip())',
        options: ['  halo  ', 'halo', '"halo"', '"  halo  "'],
        answer: 1,
        explanation:
          'strip() membuang spasi di awal dan akhir string. Isi di tengah tidak ikut berubah.',
        review: {
          label: 'Metode string: upper, lower, strip, title, replace',
          href: lessonHref('python', 'p-str-method'),
        },
      },
      {
        id: 'q7',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Untuk mengubah angka 25 menjadi teks "25", pakai apa?',
        options: ['int(25)', 'float(25)', 'str(25)', 'bool(25)'],
        answer: 2,
        explanation:
          'str() mengubah nilai apa pun jadi teks. int() dan float() justru mengubah teks jadi angka.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q8',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(int("10") + int("5"))',
        options: ['105', '15', '"105"', 'Error'],
        answer: 1,
        explanation:
          'Kedua teks dikonversi jadi angka dulu: 10 + 5 = 15. Kalau salah satu tidak dikonversi, Python tidak bisa menjumlahkannya.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q9',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Mana yang benar untuk membaca angka dari input()?',
        options: [
          'nama = input()',
          'umur = int(input())',
          'umur = input(int)',
          'umur = input + int',
        ],
        answer: 1,
        explanation:
          'int(input()) membungkus pemanggilan input, jadi yang dikonversi adalah teks yang diketik user, bukan fungsi input-nya.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q10',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = input()\nprint(type(x).__name__)',
        options: ['int', 'float', 'str', 'bool'],
        answer: 2,
        explanation:
          'input() selalu mengembalikan string, jadi typenya str. Tidak ada tipe lain yang mungkin muncul di sini.',
        review: { label: 'input(): nanya ke pengguna', href: lessonHref('python', 'p-input') },
      },
      {
        id: 'q11',
        kind: 'Tebak output',
        difficulty: 'sulit',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(int("3.5"))',
        options: ['3.5', '3', 'Error: ValueError', '0'],
        answer: 2,
        explanation:
          'int() hanya bisa mengubah teks yang berisi angka bulat. "3.5" punya titik desimal, jadi ValueError muncul. Pakai float() untuk kasus ini.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q12',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Kenapa isi input() perlu dibungkus int() sebelum dipakai di perhitungan?',
        options: [
          'Supaya int() otomatis menambah spasi',
          'Karena input() menghasilkan teks yang tidak bisa dihitung',
          'Supaya variabelnya kelihatan rapi',
          'Karena int() membuat program berjalan lebih cepat',
        ],
        answer: 1,
        explanation:
          'Teks tidak bisa dijumlahkan dengan angka, jadi harus diubah dulu ke int() atau float() sebelum masuk ke perhitungan.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
      {
        id: 'q13',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'print(len("halo"))',
        options: ['4', '5', 'halo', 'Error'],
        answer: 0,
        explanation: 'len() menghitung jumlah karakter. Kata "halo" punya 4 huruf.',
        review: { label: 'String dan f-string', href: lessonHref('python', 'p-string') },
      },
      {
        id: 'q14',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Apa gunanya method split()?',
        options: [
          'Mengubah teks menjadi daftar bagian',
          'Menghapus spasi di awal dan akhir',
          'Mengganti semua huruf jadi besar',
          'Menghitung panjang teks',
        ],
        answer: 0,
        explanation:
          'split() memecah teks berdasarkan pemisah, jadi "a,b,c".split(",") menghasilkan daftar ["a", "b", "c"].',
        review: {
          label: 'split() dan join(): memecah dan menggabungkan teks',
          href: lessonHref('python', 'p-str-split'),
        },
      },
      {
        id: 'q15',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = input()\nprint(x + "hai")',
        options: ['Error', 'hai', 'xhai', 'Teks yang diketik diikuti "hai"'],
        answer: 3,
        explanation:
          'Teks + teks berarti menyambung. Jadi kalau user mengetik "satu", hasilnya "satuhai".',
        review: { label: 'input(): nanya ke pengguna', href: lessonHref('python', 'p-input') },
      },
      {
        id: 'q16',
        kind: 'Cari bug',
        difficulty: 'sedang',
        prompt: 'Kenapa baris ini menimbulkan error?',
        code: 'umur = input()\nprint(umur + 1)',
        options: [
          'Teks tidak bisa dijumlahkan dengan angka',
          'print() tidak boleh dipakai',
          'Nama umur sudah dipakai Python',
          'input() butuh argumen',
        ],
        answer: 0,
        explanation: 'umur berisi teks. Menjumlahkan str dengan int memunculkan TypeError.',
        review: {
          label: 'Konversi tipe: int(), float(), str()',
          href: lessonHref('python', 'p-konversi'),
        },
      },
    ],
  },
  {
    id: 'python-if-else',
    title: 'If / Else',
    lang: 'python',
    lesson: { title: 'If / Else', href: '/modul/python/operator-kondisi' },
    covers: [
      { label: 'Operator perbandingan: ==, !=, >, <', href: lessonHref('python', 'p-banding') },
      { label: 'Operator logika: and, or, not', href: lessonHref('python', 'p-logika') },
      { label: 'if / elif / else: ambil keputusan', href: lessonHref('python', 'p-kondisi') },
    ],
    questions: [
      {
        id: 'q1',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 75\nif nilai >= 80:\n    print("A")\nelse:\n    print("B")',
        options: ['A', 'B', 'A B', 'Error'],
        answer: 1,
        explanation: '75 tidak memenuhi nilai >= 80, jadi cabang else yang jalan dan mencetak "B".',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q2',
        kind: 'Pilihan ganda',
        difficulty: 'sedang',
        prompt: 'Kapan program mencetak "reminder" di bawah ini?',
        code: 'nilai = 85\nif nilai >= 80:\n    print("lulus")\nelif nilai >= 70:\n    print("reminder")\nelse:\n    print("tidak")',
        options: [
          'Selalu',
          'Hanya kalau nilai di antara 70 sampai 79',
          'Hanya kalau nilai di bawah 70',
          'Tidak pernah',
        ],
        answer: 1,
        explanation:
          'elif hanya dicek kalau semua kondisi sebelumnya gagal. Karena 85 sudah >= 80, cabang elif dilewati.',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q3',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 50\nif nilai > 60:\n    print("A")\nelif nilai > 40:\n    print("B")\nelse:\n    print("C")',
        options: ['A', 'B', 'C', 'Tidak ada yang tercetak'],
        answer: 1,
        explanation:
          '50 gagal lolos kondisi pertama, tapi lolos kondisi kedua (50 > 40), sehingga yang tercetak "B".',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q4',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Kenapa "if" di Python harus diikuti indentasi?',
        options: [
          'Supaya kodenya kelihatan rapi',
          'Indentasi menentukan mana baris yang jadi bagian dari blok',
          'Indentasi menambah kecepatan program',
          'Indentasi wajib hanya di dalam fungsi',
        ],
        answer: 1,
        explanation:
          'Python memakai indentasi sebagai penanda blok, sama seperti kurung kurawal di bahasa lain. Baris tanpa indentasi yang tepat dianggap di luar blok.',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q5',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'x = 10\nif x > 5 and x < 20:\n    print("dalam")',
        options: ['dalam', 'luar', 'Tidak ada yang tercetak', 'Error'],
        answer: 0,
        explanation:
          'Operator and berarti dua-duanya harus benar. 10 lebih besar dari 5 dan lebih kecil dari 20, jadi syarat terpenuhi.',
        review: {
          label: 'Operator logika: and, or, not',
          href: lessonHref('python', 'p-logika'),
        },
      },
      {
        id: 'q6',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Apa arti tanda "!" (bukan) di Python?',
        options: [
          'Menyatakan error',
          'Membalik nilai boolean',
          'Menandai komentar',
          'Menjalankan perintah',
        ],
        answer: 1,
        explanation:
          'Operator "not" membalik nilai boolean: not True = False, not False = True. Tanda "!" dipakai di JavaScript.',
        review: {
          label: 'Operator logika: and, or, not',
          href: lessonHref('python', 'p-logika'),
        },
      },
      {
        id: 'q7',
        kind: 'Tebak output',
        difficulty: 'sulit',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 0\nif nilai:\n    print("ada")\nelse:\n    print("tidak ada")',
        options: ['ada', 'tidak ada', '0', 'Error'],
        answer: 1,
        explanation:
          'Angka 0 dianggap False di Python, jadi kondisi if bernilai salah dan yang masuk cabang else.',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q8',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'umur = 20\nif umur >= 17:\n    print("boleh")\nelse:\n    print("belum")',
        options: ['boleh', 'belum', '20', 'Error'],
        answer: 0,
        explanation: '20 memenuhi syarat umur >= 17, jadi yang tercetak "boleh".',
        review: {
          label: 'Operator perbandingan: ==, !=, >, <',
          href: lessonHref('python', 'p-banding'),
        },
      },
      {
        id: 'q9',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Mana penulisan kondisi yang benar?',
        options: ['if nilai = 10:', 'if nilai == 10:', 'if = 10 nilai:', 'if (10 == nilai:'],
        answer: 1,
        explanation:
          'Perbandingan pakai dua tanda sama dengan (==). Satu tanda sama dengan itu assignment, dan kurung "(" tanpa ")" menyebabkan SyntaxError.',
        review: {
          label: 'Operator perbandingan: ==, !=, >, <',
          href: lessonHref('python', 'p-banding'),
        },
      },
      {
        id: 'q10',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 72\nif nilai >= 80:\n    print("A")\nelif nilai >= 70:\n    print("B")\nelse:\n    print("C")',
        options: ['A', 'B', 'C', 'Tidak ada yang tercetak'],
        answer: 1,
        explanation:
          '72 gagal di kondisi pertama (>= 80) tapi lolos di kedua (>= 70), sehingga hasilnya "B".',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q11',
        kind: 'Tebak output',
        difficulty: 'mudah',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 55\nif nilai > 50:\n    print("baik")',
        options: ['baik', 'kurang', 'Tidak ada yang tercetak', 'Error'],
        answer: 0,
        explanation:
          'Syarat 55 > 50 terpenuhi, jadi program mencetak "baik". Tidak perlu ada else kalau hanya satu kondisi.',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q12',
        kind: 'Pilihan ganda',
        difficulty: 'sedang',
        prompt: 'Mana penulisan indentasi yang benar di Python?',
        options: [
          'if x > 0:\n    print("ya")',
          'if x > 0:\nprint("ya")',
          'if x > 0\n    print("ya")',
          'if x > 0:\n\t print("ya")',
        ],
        answer: 0,
        explanation:
          'Baris di dalam blok harus indentasi dan diawali titik dua. Empat spasi adalah standarnya. Opsi terakhir memakai tab dan spasi sekaligus, yang memicu TabError.',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
      {
        id: 'q13',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 100\nif nilai <= 100:\n    print("buruk")\nelse:\n    print("baik")',
        options: ['baik', 'buruk', 'keduanya', 'Error'],
        answer: 1,
        explanation: '100 <= 100 bernilai benar, jadi cabang if yang jalan dan mencetak "buruk".',
        review: {
          label: 'Operator perbandingan: ==, !=, >, <',
          href: lessonHref('python', 'p-banding'),
        },
      },
      {
        id: 'q14',
        kind: 'Pilihan ganda',
        difficulty: 'mudah',
        prompt: 'Apa bedanya "or" dan "and" di Python?',
        options: [
          'or butuh semua syarat benar, and butuh salah satu',
          'or cukup salah satu syarat benar, and butuh semua syarat benar',
          'Keduanya sama saja',
          'or hanya untuk angka, and hanya untuk teks',
        ],
        answer: 1,
        explanation:
          '"or" bernilai benar kalau minimal satu syarat benar. "and" baru bernilai benar kalau semua syaratnya benar.',
        review: {
          label: 'Operator logika: and, or, not',
          href: lessonHref('python', 'p-logika'),
        },
      },
      {
        id: 'q15',
        kind: 'Tebak output',
        difficulty: 'sedang',
        prompt: 'Apa yang tercetak kalau program ini dijalankan?',
        code: 'nilai = 45\nif nilai < 0:\n    print("negatif")\nelif nilai == 0:\n    print("nol")\nelse:\n    print("positif")',
        options: ['negatif', 'nol', 'positif', 'Error'],
        answer: 2,
        explanation:
          '45 bukan negatif dan bukan nol, jadi dua kondisi pertama gagal dan program masuk cabang else yang mencetak "positif".',
        review: {
          label: 'if / elif / else: ambil keputusan',
          href: lessonHref('python', 'p-kondisi'),
        },
      },
    ],
  },
];
