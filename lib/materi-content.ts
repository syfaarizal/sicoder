import type { MateriBab } from './materi';

/**
 * Konten khusus per bab. Isinya mengikuti desain "Redesign Modul (Tema Gelap) - Pelajaran (materi)".
 * Bab yang tidak ada di sini dibangun otomatis dari pelajaran yang ada (lihat lib/materi.ts).
 */
export const customBabs: Record<string, MateriBab> = {
  'python:input-dan-konversi': {
    id: 'input-dan-konversi',
    lang: 'python',
    title: 'Input dan Konversi',
    crumb: 'Dasar',
    minutes: 7,
    intro: [
      'Program jadi jauh lebih seru kalau bisa bicara dengan penggunanya. Di bab ini kamu belajar menerima ketikan pengguna lewat {{input()}}, lalu mengubahnya jadi angka supaya bisa dihitung.',
      'Tekan **Run** untuk mencoba. Python jalan langsung di browser, tanpa install apa-apa. Saat program meminta input, ketik jawabanmu di kolom output.',
    ],
    sections: [
      {
        id: 'menerima-input',
        title: 'Menerima input',
        blocks: [
          {
            k: 'p',
            text: '{{input()}} menampilkan sebuah pertanyaan, menunggu pengguna mengetik, lalu mengembalikan apa yang diketik. Hasilnya biasanya disimpan di variabel.',
          },
          {
            k: 'table',
            head: ['Bagian', 'Fungsinya'],
            rows: [
              ['`input', '~Perintah bawaan untuk meminta ketikan pengguna.'],
              ['`( )', '~Berisi pertanyaan yang ditampilkan.'],
              ['`nama =', '~Menyimpan jawaban pengguna ke variabel nama.'],
            ],
          },
        ],
      },
      {
        id: 'tipe-input',
        title: 'Hasilnya selalu teks',
        blocks: [
          {
            k: 'p',
            text: 'Ini jebakan paling umum bagi pemula: apa pun yang diketik, {{input()}} selalu mengembalikan **teks** (str), termasuk kalau yang diketik adalah angka.',
          },
          {
            k: 'note',
            label: 'Prediksi dulu:',
            text: 'kalau pengguna mengetik 5, apa yang tercetak oleh kode di bawah?',
          },
          {
            k: 'code',
            card: {
              files: [
                {
                  label: 'main.py',
                  lang: 'py',
                  code: 'x = input("Angka: ")\nprint(x * 3)\nprint(type(x))',
                },
              ],
              sample: "Angka: 5\n555\n<class 'str'>",
            },
          },
          {
            k: 'p',
            text: 'Teks {{"5"}} dikali 3 berarti teksnya diulang tiga kali, jadi hasilnya {{555}}, bukan 15.',
          },
        ],
      },
      {
        id: 'konversi',
        title: 'Mengubah tipe',
        blocks: [
          {
            k: 'p',
            text: 'Bungkus hasil input dengan {{int()}} untuk mengubahnya jadi bilangan bulat, atau {{float()}} kalau ada desimalnya.',
          },
          {
            k: 'code',
            card: {
              files: [
                {
                  label: 'main.py',
                  lang: 'py',
                  code: 'umur = int(input("Umur kamu: "))\nprint("Tahun depan kamu", umur + 1, "tahun")',
                },
              ],
              sample: 'Umur kamu: 17\nTahun depan kamu 18 tahun',
            },
          },
          {
            k: 'table',
            head: ['Fungsi', 'Hasil', 'Contoh'],
            rows: [
              ['`int("7")', 'bilangan bulat', '~`7'],
              ['`float("3.5")', 'bilangan desimal', '~`3.5'],
              ['`str(42)', 'teks', '~`"42"'],
            ],
          },
        ],
      },
      {
        id: 'error',
        title: 'Error yang sering muncul',
        blocks: [
          {
            k: 'p',
            text: 'Kalau yang diketik bukan angka, {{int()}} tidak bisa mengubahnya dan Python berhenti dengan error. Baca pesannya dari baris paling bawah.',
          },
          {
            k: 'code',
            card: {
              files: [
                {
                  label: 'main.py',
                  lang: 'py',
                  code: 'umur = int(input("Umur kamu: "))',
                },
              ],
              sample:
                'Umur kamu: tujuh belas\nTraceback (most recent call last):\n  File "main.py", line 1, in <module>\n    umur = int(input("Umur kamu: "))\nValueError: invalid literal for int() with base 10: \'tujuh belas\'',
            },
          },
          {
            k: 'table',
            head: ['Kesalahan', 'Contoh', 'Error'],
            rows: [
              ['Lupa konversi', '`"5" + 1', '~`TypeError'],
              ['Yang diketik bukan angka', '`int("abc")', '~`ValueError'],
              ['Desimal pakai koma', '`float("3,5")', '~`ValueError'],
            ],
          },
        ],
      },
    ],
    exercises: [
      {
        id: 'lat-1',
        title: 'Tahun depan',
        desc: 'Minta umur pengguna, lalu cetak umurnya tahun depan.',
        starter: '# Minta umur, cetak umur tahun depan',
        hint: 'Pakai {{int(input(...))}} supaya umurnya jadi angka, lalu tambahkan 1.',
        solution: 'umur = int(input("Umur kamu: "))\nprint("Tahun depan kamu", umur + 1, "tahun")',
        expect: ['\\d+\\s*tahun'],
      },
      {
        id: 'lat-2',
        title: 'Jumlah dua angka',
        desc: 'Minta dua angka, lalu cetak hasil penjumlahannya.',
        starter: '# Minta dua angka lalu jumlahkan',
        hint: 'Simpan dua input dalam dua variabel, baru jumlahkan keduanya.',
        solution:
          'a = int(input("Angka pertama: "))\nb = int(input("Angka kedua: "))\nprint("Jumlah:", a + b)',
        expect: ['\\d'],
      },
      {
        id: 'lat-3',
        title: 'Perbaiki bug',
        desc: 'Kode ini punya dua bug. Perbaiki supaya berjalan tanpa error.',
        starter: 'Nama = input("Nama: ")\numur = input("Umur: ")\nprint(nama, "berumur", umur + 1)',
        hint: 'input() selalu mengembalikan teks, jadi umur perlu dibungkus int().',
        solution:
          'nama = input("Nama: ")\numur = int(input("Umur: "))\nprint(nama, "berumur", umur + 1)',
        expect: ['berumur'],
      },
    ],
    summary: [
      '{{input()}} meminta ketikan pengguna dan selalu mengembalikan teks.',
      '{{int()}} dan {{float()}} mengubah teks menjadi angka.',
      'Teks dikali angka diulang; teks ditambah angka menimbulkan {{TypeError}}.',
      'Teks yang bukan angka menimbulkan {{ValueError}} saat dikonversi.',
    ],
    next: {
      id: 'operator-dan-kondisi',
      title: 'Operator dan Kondisi',
      desc: 'Membandingkan nilai dan membuat program mengambil keputusan.',
      href: '/materi?lang=python&bab=operator-dan-kondisi',
    },
    anchors: { 'p-input': 'menerima-input', 'p-konversi': 'konversi' },
  },
};
