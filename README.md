# SICODER

Browser-based coding & learning environment (PRD v1.0). Next.js (App Router) + TypeScript + Tailwind CSS 3 + CodeMirror 6.

Seluruhnya berjalan di browser: **tanpa backend, tanpa akun, tanpa install**. Kode siswa tidak pernah menyeberang ke server.

## Jalankan lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek build produksi (sekalian type check)
npm run format   # Prettier untuk seluruh project
```

## Rute

| Rute                    | Isi                                                                     |
| ----------------------- | ----------------------------------------------------------------------- |
| `/`                     | Landing: pilih Web / Python, ringkasan modul, roadmap, langkah belajar  |
| `/materi`               | Katalog materi + isi topik (bisa dicari, ada sidebar, progress per bab) |
| `/modul/[slug]`         | Detail modul: `python` atau `web`                                       |
| `/modul/[slug]/[topic]` | Halaman topik: daftar pelajaran + link ke quiz topik tersebut           |
| `/roadmap`              | Peta jalur belajar: Python Developer, Web Developer, Product Builder    |
| `/quiz`                 | Daftar paket soal                                                       |
| `/quiz/[id]`            | _runner quiz_ (mis. `python-variabel`, `web-js`)                        |
| `/challenge`            | Daftar tantangan ngoding                                                |
| `/challenge/[id]`       | _runner challenge_ (mis. `c-sum`, `c-todo`)                             |
| `/workspace/web`        | Workspace Web: tab HTML/CSS/JS, preview sandbox                         |
| `/workspace/python`     | Workspace Python: editor + terminal Pyodide                             |
| `/about`                | Tentang SICODER + FAQ                                                   |

Halaman statis semua, jadi `next build` menghasilkan situs yang bisa dilayani sebagai file statis.

## Struktur

### Halaman dan komponen

| Path                                                     | Isi                                                                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `app/page.tsx`                                           | Landing page                                                                                            |
| `app/materi/page.tsx`                                    | Halaman materi: katalog per kategori + mode baca bab (`?bab=`)                                          |
| `app/modul/[slug]/page.tsx`                              | Detail modul (`python`, `web`)                                                                          |
| `app/modul/[slug]/[topic]/page.tsx`                      | Halaman topik: daftar pelajaran di topik + link ke quiz-nya                                             |
| `app/roadmap/page.tsx`                                   | Timeline jalur belajar                                                                                  |
| `app/quiz/page.tsx`, `app/quiz/[id]/page.tsx`            | Katalog & runner quiz                                                                                   |
| `app/challenge/page.tsx`, `app/challenge/[id]/page.tsx`  | Katalog & runner challenge                                                                              |
| `app/workspace/{web,python}/page.tsx`                    | Workspace per bahasa                                                                                    |
| `components/WebWorkspace.tsx`                            | Tab HTML/CSS/JS, iframe sandbox, toggle Hasil/Console                                                   |
| `components/PythonWorkspace.tsx`                         | Editor + terminal, Pyodide di Web Worker (timeout 60 detik, tombol Stop)                                |
| `components/CodeEditor.tsx`                              | Wrapper CodeMirror 6: tema, key bindings (Default/Vim/Emacs), autocomplete, auto-close, nomor baris     |
| `components/WorkspaceFrame.tsx`                          | Cangkang workspace: header, sidebar materi dengan splitter, dialog pengaturan                           |
| `components/SplitView.tsx`                               | Editor + hasil/terminal: tata letak Tabbed / Stacked / Side by side dengan splitter                     |
| `components/Splitter.tsx`                                | Pembatas yang bisa digeser (mouse, sentuh, keyboard)                                                    |
| `components/SettingsDialog.tsx`                          | Settings ringkas + Advanced editor settings (tema, font, behavior, indentasi)                           |
| `components/FileTabs.tsx`                                | Header editor: tab file dengan ikon, dropdown daftar file, tombol +, menu ⋮                             |
| `components/Menu.tsx`, `FileIcon.tsx`, `ProblemList.tsx` | Menu popover, ikon file, daftar Problems                                                                |
| `components/MiniPlayground.tsx`                          | Contoh kode yang bisa diedit dan dijalankan di dalam materi (state lokal, tidak menyentuh editor utama) |
| `components/LessonView.tsx`                              | Tampilan satu materi: penjelasan, tip, dan contoh-contoh runnable                                       |
| `components/LearningPanel.tsx`                           | Sidebar materi (hybrid: ikut konteks lesson, bisa dicari, bisa ditutup)                                 |
| `components/RichText.tsx`                                | Teks dengan penanda `{{kode}}` yang dirender sebagai `<code>`                                           |
| `components/TerminalView.tsx`                            | Terminal: warna ANSI, clear screen, `\r`, kolom input inline                                            |
| `components/quiz/QuizRunner.tsx`                         | Runner quiz: soal, opsi, progres jawaban                                                                |
| `components/materi/`                                     | Mode baca bab: daftar bab, artikel, kartu kode runnable, latihan, daftar isi                            |
| `components/materi/CodeBody.tsx`                        | Blok kode read-only yang diberi warna (kartu kode bab & cuplikan katalog modul)                          |
| `components/challenge/ChallengeRunner.tsx`               | Runner challenge: editor, Submit, daftar hasil test, preview                                            |
| `components/landing/`                                    | Komponen landing page: navbar, hero, dekorasi, ikon, slot iklan                                         |
| `components/art/`                                        | Ilustrasi SVG per topik (HTML, CSS, JavaScript, Python)                                                 |
| `components/ui/`                                         | `ModuleShell` (kerangka layar modul) dan `Progress` (bar progres)                                       |

### Pustaka

| Path                       | Isi                                                                                          |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `lib/content.ts`           | Materi Web (52 topik) + helper `mk(...)`, kategori, urutan, pencarian                        |
| `lib/content-python.ts`    | Materi Python (32 topik), kategori, urutan, baris "Setelah ini kamu bisa"                    |
| `lib/quiz.ts`              | Skema & utilitas quiz: tipe soal, attempt acak, skor, hasil per tingkat kesulitan            |
| `lib/quiz-packs.ts`        | Agregator bank soal (menggabungkan Python & Web)                                             |
| `lib/quiz-packs-python.ts` | Bank soal Python: 3 paket / 46 soal                                                          |
| `lib/quiz-packs-web.ts`    | Bank soal Web: 3 paket / 45 soal                                                             |
| `lib/topics.ts`            | Definisi 6 topik modul: pelajaran yang dibahas + paket soal terkait                          |
| `lib/challenges.ts`        | Tantangan ngoding: 7 challenge / 15 test                                                     |
| `lib/modules.ts`           | Metadata modul, section quiz, jalur roadmap                                                  |
| `lib/challengeRunner.ts`   | Harness pengujian challenge (Python & Web)                                                   |
| `lib/pyRunner.ts`          | Runner Python bersama untuk contoh di materi (Web Worker terpisah dari workspace)            |
| `lib/runner.ts`            | Runtime Web: bangun dokumen sandbox, gabung file tambahan, petakan lokasi error              |
| `lib/format.ts`            | Prettier di browser (HTML, CSS, JS)                                                          |
| `lib/ansi.ts`              | Model terminal mini: warna ANSI, clear screen, `\r`                                          |
| `lib/errors.ts`            | Penjelasan error (Python dan JavaScript) dalam bahasa Indonesia sederhana untuk tab Problems |
| `lib/themes.ts`            | Daftar tema editor (gelap dan terang), warna toolbar/terminal, pilihan font                  |
| `lib/usePersistent.ts`     | Hook state di localStorage + definisi pengaturan editor                                      |
| `lib/progress.ts`          | Topik yang sudah visited + perhitungan progres per bab                                       |
| `lib/materi.ts`            | Model bab materi: bab generik dari pelajaran, crumb, quiz, bab berikutnya                    |
| `lib/materi-content.ts`    | Isi khusus per bab (ditulis manual, memakai blok paragraf/kode/tabel/tip)                    |
| `lib/highlight.ts`         | Pewarnaan kode read-only (Python/HTML/CSS/JS) pakai parser Lezer, warna tema One Dark        |

### Aset

| Path                  | Isi                                                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/py-worker.js` | Web Worker Pyodide (runtime dimuat dari CDN saat Run pertama)                                                                                            |
| `public/sw-input.js`  | Service worker kecil yang membuat `input()` dan `time.sleep()` Python bisa menunggu di dalam Web Worker (jalan di semua browser, tanpa header COOP/COEP) |
| `public/py-lint.py`   | Pengumpul error sintaks Python: menemukan semua baris bermasalah sekaligus                                                                               |
| `public/media/`       | Contoh audio dan video lokal (dipakai materi Audio dan Video)                                                                                            |

### CSS

| Path              | Isi                                                     |
| ----------------- | ------------------------------------------------------- |
| `app/globals.css` | Token warna, font, dan gaya dasar (dark theme tunggal)  |
| `app/modules.css` | Design system layar modul — semua kelas berawalan `mx-` |
| `app/materi.css`  | Mode baca bab materi — semua kelas berawalan `mt-`      |
| `app/landing.css` | Landing page — semua kelas berawalan `lp-`              |

Tailwind dipakai di komponen workspace dan landing. Layar modul (modul, roadmap, quiz, challenge) memakai CSS biasa dengan prefiks `mx-` supaya dua bahasa visual itu tidak saling menabrak.

## Materi

- Cari topik di sidebar atau halaman `/materi`, misalnya "padding", "jarak dalam", "addEventListener". Pencarian mencocokkan judul, kata kunci, penjelasan, bahkan isi kode, dan tidak peduli huruf besar-kecil.
- Setiap topik punya penjelasan singkat dan contoh yang bisa **diedit dan di-Run langsung di materi**. Kode di editor utama tidak berubah. Tombol **Ke editor** memindahkan contoh ke editor utama (dengan konfirmasi).
- Contoh Web berjalan otomatis sebentar setelah berhenti mengetik. Contoh Python dijalankan dengan tombol Run.
- Tiap topik punya ilustrasi SVG sendiri (`components/art/`).

Total **84 topik**: 52 Web (HTML, CSS, JavaScript) dan 32 Python.

### Kategori dan nomor

Topik dikelompokkan per kategori dan diberi nomor berurutan per bahasa (1, 2, 3...). Halaman `/materi` menampilkan daftar isi per kategori, dan tiap topik punya tombol topik sebelumnya/berikutnya. Kategori diatur di `CATEGORY` dan urutannya di `CATEGORY_ORDER` pada `lib/content.ts`.

### Kemampuan yang dibangun

Selain per sintaks, tiap topik punya baris **"Setelah ini kamu bisa ..."** yang menyebut kemampuan yang dibangun (diatur di `GOALS` pada `lib/content-python.ts`). Kategori **Proyek Kecil** mengajarkan lewat membuat sesuatu, bertahap dari Langkah 1 sampai selesai, dengan satu tantangan lanjutan di akhir. Pencarian materi juga mencocokkan isi baris kemampuan ini.

Jalur belajar Python (32 topik): Dasar Python, Input dan Konversi, Operator dan Kondisi, Perulangan, Koleksi Data, Fungsi, Menangani Error, Module, Trik Praktis, lalu Proyek Kecil. Urutan topik Python diatur di `LESSON_ORDER`.

### Menambah materi

Di `lib/content.ts`, tambahkan satu panggilan `mk(...)` ke array `lessons`:

```ts
mk(
  'w-nama-unik',
  'CSS',
  'Judul topik',
  'Deskripsi singkat',
  'kata,kunci,untuk,pencarian',
  `Penjelasan singkat dengan bahasa santai.`,
  [
    {
      t: 'Judul contoh',
      n: 'Catatan opsional',
      h: '<p>HTML</p>',
      c: 'p { color: red; }',
      j: 'console.log(1)',
    },
  ],
  'Tip opsional',
);
```

`id` yang berawalan `p-` dianggap Python (pakai `p: 'kode python'` pada contoh), selain itu Web. Bagian `h`, `c`, `j` yang tidak ditulis tidak akan punya tab di contoh.

Materi Python ditulis sebagai objek di `PY_LESSONS` pada `lib/content-python.ts` (bukan lewat `mk`), lalu digabungkan ke `lessons` oleh `lib/content.ts`.

## Quiz

- 6 paket soal, 91 soal total: 3 paket Python (Variabel & Tipe Data, Input & Konversi, If / Else) dan 3 paket Web (HTML, CSS, JavaScript).
- Tiap soal punya jenis (Tebak output / Pilihan ganda / Cari bug), tingkat kesulitan (Mudah/Sedang/Sulit), penjelasan, dan link ke bagian materi yang perlu diulang kalau jawabannya salah.
- Tiap percobaan mengambil 10 soal acak dari paketnya; lulus kalau skornya minimal 70%.
- Jawaban dan daftar soal percobaan disimpan di `localStorage` (`sicoder:quiz:v1`), jadi progress kelihatan di katalog dan tidak hilang saat reload. Data versi lama (`sicoder:quiz`) otomatis dimigrasikan.
- Setiap paket punya halaman topik sendiri di `/modul/[lang]/[topic]`, yang memuat daftar pelajaran dan link balik ke quiz-nya.

Menambah soal: tambah entri ke `PYTHON_PACKS` (`lib/quiz-packs-python.ts`) atau `WEB_PACKS` (`lib/quiz-packs-web.ts`), lalu daftarkan topiknya di `lib/topics.ts`.

## Challenge

- 7 tantangan ngoding: 5 Python (jumlahkan dua angka, ganjil/genap, balik urutan kata, frekuensi kata, kurung seimbang) dan 2 Web (salam personal, daftar tugas interaktif).
- Setiap challenge punya pernyataan, contoh pemakaian, hint, kode awal, level (Pemula/Menengah/Mahir), XP, dan link ke topik materi asal.
- Uji jalan otomatis setelah Submit: Python mengevaluasi tiap ekspresi test di namespace yang sama dengan kode kamu; Web menjalankan test di iframe lalu mengirim hasilnya balik.
- Kode dan status "terpecahkan" disimpan di `localStorage`.

Menambah challenge: tambah entri ke array `CHALLENGE_TASKS` di `lib/challenges.ts`. Field `tests` berisi `{ label, expr, expect }` — `expr` adalah ekspresi yang dievaluasi, `expect` hasil yang diharapkan.

## Splitter

- Garis pemisah antara **materi dan workspace**, serta **editor dan hasil/terminal**, bisa digeser.
- Keyboard: fokus ke garis, lalu panah untuk geser, Enter atau klik ganda untuk reset.
- Ukuran tersimpan di localStorage (`sicoder:split:*`, `sicoder:panel`). Di layar kecil panel materi menutupi layar penuh.

## Pengaturan editor

Font, ukuran huruf, layout (per workspace), tema editor, tema terminal, key bindings, suggestions, line height, auto-run, wrap, nomor baris, auto-close bracket, indentasi. Semua tersimpan di `sicoder:settings`. Tambah tema baru di `lib/themes.ts`.

## Shortcut

- `Ctrl/Cmd + Enter`: Run
- `Shift + Alt + F`: Format dengan Prettier (HTML/CSS/JS)

## Catatan dan TODO

- Persistence memakai localStorage. PRD merekomendasikan IndexedDB untuk dokumen kode; ganti isi `lib/usePersistent.ts` bila perlu.
- Prettier tidak mendukung Python, jadi tombol Format hanya ada di Web workspace.
- `input()` di Python didukung lewat service worker. Posisi kursor lanjutan ANSI (mis. `\033[5;10H`) belum didukung; yang dikenali: warna/gaya, clear screen, dan `\r`.
- `os.system()` hanya mengenali `clear` dan `cls`; perintah shell lain mengembalikan kode 127.
- Konten masih TypeScript biasa; migrasi ke MDX sesuai PRD saat materi bertambah.
- Belum ada: Library `/library/[language]/[topic]`, learning paths `/paths`.

## File tambahan

- **Python:** tombol **+** di tab menambah file seperti `alat.py`. Run selalu menjalankan `main.py`, dan file lain bisa dipakai lewat `import alat`. Tiap Run memakai namespace baru (variabel Run sebelumnya tidak terbawa), dan output Run sebelumnya dihapus.
- **Web:** tombol **+** menambah file `.css` atau `.js`. File tambahan otomatis tersambung tanpa perlu menulis `<link>` atau `<script>`: `.css` dipasang setelah CSS utama, `.js` dipasang sebelum JS utama (semua berbagi scope global, jadi fungsi di `helper.js` bisa dipakai di JS utama).
- File tambahan tersimpan di localStorage bersama kode utama. Menghapus file memakai tombol × di tab.

## Header editor dan terminal

- **Editor:** tab file (dengan ikon), dropdown ⌄ untuk daftar file, tombol + untuk file baru, dan menu ⋮ (Reset, dan Format untuk Web).
- **Terminal / Output:** tombol **Run** ada di header terminal (Python) atau header hasil (Web), bersama tab **Terminal** dan **Problems**.
- **Problems (Python):** error sintaks terdeteksi langsung saat kode diketik, tanpa perlu Run. Semua baris yang bermasalah ditampilkan sekaligus, bukan hanya error pertama. Kalau sebuah baris diperbaiki, errornya hilang dan yang tersisa tinggal masalah yang belum diperbaiki. Error runtime dari Run juga ikut ditampilkan di sini. Klik item untuk melompat ke barisnya di editor. Traceback di terminal diringkas ke file milik kamu saja.
- **Problems (Web):** menampilkan error JavaScript dari preview (tanpa lompat baris, karena JS utama dan file tambahan digabung).

## Python interaktif (terminal)

- **`input()`** bekerja: saat program meminta masukan, kolom ketik muncul langsung di terminal, di ujung baris prompt. Tekan Enter untuk mengirim. Waktu menunggu ketikan tidak dihitung ke batas waktu program.
- **Warna dan clear screen ANSI** (`\033[1m`, `\033[38;5;203m`, `os.system("clear")`) dirender di terminal. `\r` menimpa baris yang sama (cocok untuk progress bar).
- **`shutil.get_terminal_size()`** mengembalikan ukuran terminal yang sebenarnya (kolom dan baris dihitung dari panel terminal).
- **`time.sleep()`** benar-benar menunggu tanpa membakar CPU, jadi animasi teks huruf demi huruf berjalan semestinya.
- Kode dijalankan seperti `python main.py`: `__name__` bernilai `"__main__"`, jadi blok `if __name__ == "__main__":` jalan.
- Batas waktu program 60 detik (tombol Stop selalu tersedia).
- Service worker perlu aktif. Kalau `input()` menampilkan pesan "Layanan input belum aktif", muat ulang halaman dengan Ctrl+Shift+R.

## Problems yang lebih jelas

Tiap masalah menampilkan: lokasi (`file:baris`), pesan asli, baris kode yang bermasalah, dan penjelasan singkat dalam bahasa Indonesia tentang apa yang harus dicek. Berlaku untuk Python (error sintaks dan runtime) dan JavaScript. Di Web, error JavaScript dipetakan ke file dan baris aslinya (termasuk file `.js` tambahan), dan klik item akan melompat ke barisnya. `console.error()` yang ditulis sendiri tetap hanya muncul di Console, bukan di Problems.

## Changelog

### v0.10

- **Mode baca bab materi:** `/materi?lang=<python|web>&bab=<id>` dengan tiga kolom (daftar bab, artikel, daftar isi). Isi bab generik dibangun otomatis dari pelajaran (`lib/materi.ts`), bab khusus ditulis manual (`lib/materi-content.ts`). Kode di artikel bisa langsung di-Run, latihan di akhir bab otomatis dinilai lewat harness challenge yang sama dengan halaman challenge.
- **Landing page dirombak** mengikuti mockup "SICODER — Redesign Modul (Tema Gelap)": navbar pill, hero, langkah belajar, slot iklan, dan dekorasi. Semua kelas baru berawalan `lp-` di `app/landing.css`.
- **Layar modul baru:** `/modul/[slug]`, `/roadmap`, `/quiz`, `/challenge`, plus `/about`. Halaman server (statis, tanpa JS) untuk katalog dan detail; runner client untuk yang butuh interaksi.
- **Quiz:** 6 paket / 91 soal, tiap soal punya jenis (tebak output, pilihan ganda, cari bug), tingkat kesulitan, penjelasan, dan link review ke materi. Jawaban tersimpan di `sicoder:quiz:v1`.
- **Challenge:** 7 tantangan (5 Python, 2 Web) dengan pengujian otomatis lewat harness Python (`eval` + JSON) dan harness Web (iframe + `postMessage`).
- **Progress:** topik yang sudah dibaca dicatat di `sicoder:visited` dan dipakai untuk bar progres per bab di halaman materi.
- **Ilustrasi SVG** untuk tiap topik (HTML, CSS, JavaScript, Python) lewat `components/art/`.
- **Istilah kode** di dalam penjelasan bisa ditulis `{{istilah}}` dan dirender sebagai `<code>` (component `RichText`).
- Materi bertambah: Python jadi 32 topik, Web jadi 52 (total 84). CSS dapat unit, specificity, variabel, overflow, flex lanjut, grid, responsif, dan pseudo-class; JavaScript dapat operator, logika, fungsi, array, object, DOM, dan event.
- Sandbox iframe menambah `allow-modals`, jadi `alert()` di preview tidak diblokir browser.

### v0.9

- **Python: 9 topik jadi 27.** Tambahan sintaks: Comments, Input, Type conversion, Comparison operators, Logical operators, List methods, Tuple dan set, Dictionary methods, Parameter dan argument, Return value, Scope, Exception handling, Module dan import.
- **Kategori baru "Trik Praktis" (5 topik):** Metode string (upper, lower, strip, title, replace), split() dan join(), format angka (ribuan `{:,}`, desimal `:.2f`, perataan), round() beserta ceil/floor/abs, dan fungsi bawaan (sum, min, max, sorted, any, all). Semua punya ilustrasi SVG dan contoh yang bisa langsung dijalankan.
- **Input dan Type Conversion** punya kategori sendiri ("Input dan Konversi") tepat setelah dasar, supaya pengguna cepat sampai ke program interaktif.
- **Proyek Kecil (berbasis kemampuan):** program menyapa, kalkulator sederhana, game tebak angka, penghitung rata-rata nilai, dan daftar tugas di terminal. Tiap proyek dibangun bertahap dan ditutup dengan tantangan.
- Baris **"Setelah ini kamu bisa ..."** di topik Web dan Python (topik baru yang belum terdaftar di `GOALS` tidak menampilkannya), dan kategori Python disusun ulang sesuai jalur belajar.
- Materi Python baru dipisah ke `lib/content-python.ts` supaya `lib/content.ts` tidak membengkak.
- Semua contoh Python baru sudah dites berjalan, termasuk yang memakai `input()`.

### v0.8

- **HTML nambah 5 materi** (total 41 topik, HTML jadi 12): Semantic HTML, Atribut HTML, Form dan Input, Button dan Form Submission, Audio dan Video. Semantik dan Atribut masuk kategori "HTML Dasar", tiga lainnya "HTML Lanjutan".
- Contoh Audio dan Video memakai file lokal di `public/media/` (bukan tautan luar), jadi tetap jalan tanpa internet.
- Form di dalam preview bisa dikirim tanpa memuat halaman: sandbox iframe diberi `allow-forms`, dan aksi default `submit` dibatalkan supaya preview nggak terlempar keluar.

### v0.7

- **Python:** `input()` didukung; terminal memahami warna dan clear screen ANSI, `\r`, dan ukuran terminal; `time.sleep()` dan `os.system("clear")` bekerja; `__name__ == "__main__"` kini jalan; batas waktu 60 detik dan tidak dihitung saat menunggu input.
- **Web:** perbaikan bug Run kedua yang tidak menampilkan output setelah Clear (kode yang sama tidak dimuat ulang oleh iframe). Sekarang tiap Run membuat iframe baru. Berlaku juga untuk contoh di materi.
- **Problems:** penjelasan error berbahasa Indonesia, tampilan baris kode yang bermasalah, dan pemetaan error JavaScript ke file dan baris (klik untuk melompat).
- Contoh Python di materi ikut mendukung `input()` (lewat dialog) dan membuang kode warna ANSI dari output.

### v0.6

- Problems (Python) menampilkan **semua** baris yang bermasalah sekaligus, bukan hanya error pertama. Deteksi berjalan langsung saat mengetik (tanpa Run), dan error hilang otomatis begitu baris itu diperbaiki.
- Error sintaks dikumpulkan dengan cara mengulang `compile()` pada salinan kode yang baris errornya diganti, jadi pesan yang muncul sama persis dengan pesan dari Python aslinya. Lint dan Run berbagi satu worker dengan antrean, jadi keduanya tidak bentrok.
- Error runtime dari Run dan error sintaks sekarang digabung di tab Problems yang sama.

### v0.5

- Header editor dan terminal dirombak (lihat bagian di atas); Run pindah ke header terminal/hasil.
- Tab Problems dengan klik-untuk-lompat ke baris (Python).
- Materi dikelompokkan per kategori dengan nomor, daftar isi di `/materi`, dan navigasi topik sebelumnya/berikutnya.

### v0.4

- Python: output Run sebelumnya dihapus tiap Run; namespace Python direset tiap Run.
- Tambah file (Python `.py`, Web `.css` dan `.js`) dengan tab file dan tombol +.
- Materi: istilah kode di dalam penjelasan (mis. `print()`, `padding`) tampil sebagai kode. Tulis `{{istilah}}` di teks, dan istilah itu otomatis dirender sebagai `<code>`.
- Font UI memakai bobot 400 untuk teks biasa (sebelumnya terlalu tebal).

### v0.3

- Materi diperluas jadi 36 topik: HTML (7), CSS (11), JavaScript (9), Python (9), dengan bahasa santai.
- Pencarian materi lebih pintar (judul, kata kunci, penjelasan, isi kode) dan topik dikelompokkan.
- Contoh kode di materi bisa diedit dan dijalankan langsung tanpa mengganggu editor utama.
- `lib/content.ts` dirombak: bentuk `Lesson` kini punya `examples`, `keywords`, `group`. Kalau kamu sudah menambah materi sendiri di file lama, pindahkan manual ke format `mk(...)`.

### v0.2

- Settings baru (Settings + Advanced editor settings) dengan pilihan tema, font, layout, key bindings.
- Splitter untuk materi dan editor/preview.
- Dependensi baru: `@uiw/codemirror-themes-all`, `@replit/codemirror-vim`, `@replit/codemirror-emacs`, `@codemirror/language`, `@codemirror/autocomplete`. Jalankan `npm install` setelah menimpa file.
- Opsi lama `stack` diganti `layout` dan `pyLayout`; pengaturan tersimpan yang lama otomatis memakai nilai default baru.

### v0.1

- Landing, materi, Web workspace, Python workspace (Pyodide + Web Worker), Prettier, autocomplete.
