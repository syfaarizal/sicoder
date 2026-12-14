// Materi Python tambahan (sintaks + proyek berbasis kemampuan), kategori, urutan, dan baris "Setelah ini kamu bisa".
// File ini berisi data saja. Dipakai oleh lib/content.ts. Tambah topik baru dengan menambah objek ke PY_LESSONS.
// Di teks, tip, dan catatan: {{kode}} ditampilkan sebagai kode.

export interface RawLesson {
  id: string;
  group: string;
  title: string;
  desc: string;
  kw: string;
  text: string;
  analogy?: string; // analogi sehari-hari, biar materinya gampang kebayang
  ex: { t: string; n?: string; p: string }[];
  tip?: string;
}

export const PY_LESSONS: RawLesson[] = [
  {
    id: 'p-print',
    group: 'Dasar Python',
    title: 'print(): nulis output ke terminal',
    desc: 'Cara paling gampang bikin program ngomong',
    kw: 'print,tampil,output,cetak,teks,hello,komentar,nampilin,keluar di layar',
    text: '{{print()}} nulis apa aja ke terminal. Teks ditulis di dalam tanda kutip, angka boleh langsung. Jalankan aja, hasilnya langsung muncul di bawah.',
    analogy:
      '{{print()}} itu speakernya program: semua yang kamu lempar ke situ keluar di layar, nggak disimpan.',
    ex: [
      {
        t: 'Halo, Python',
        n: 'Jalankan, terus lihat baris-baris yang muncul di bawah.',
        p: '# ini komentar\nprint("Halo, dunia!")\nprint("Aku belajar Python")\nprint(2 + 3)',
      },
    ],
  },
  {
    id: 'p-comment',
    group: 'Dasar Python',
    title: 'Komentar: catatan kecil di kode',
    desc: 'Nulis catatan buat diri sendiri, kode tetap jalan',
    kw: 'comment,komentar,catatan,hash,tanda pagar,nonaktifkan,post-it,inget',
    text: 'Baris yang diawali {{#}} itu catatan, Python langsung skip. Jadi kamu bebas nulis pengingat buat diri sendiri tanpa bikin program error.',
    analogy:
      'komentar itu post-it kecil yang nempel di meja belajarmu: buat inget kamu sendiri, bukan buat orang lain.',
    ex: [
      {
        t: 'Komentar di Python',
        p: '# ini catatan, tidak dijalankan\nprint("Halo")  # komentar di ujung baris\n# print("baris ini dinonaktifkan")',
      },
    ],
    tip: 'Tulis komentar buat jelasin MENGAPA kodenya begitu, bukan buat ngulang apa yang udah kelihatan jelas.',
  },
  {
    id: 'p-variabel',
    group: 'Dasar Python',
    title: 'Variabel: nama buat nyimpen nilai',
    desc: 'Simpan nilai, ganti lagi kapan aja',
    kw: 'variabel,nama,simpan,nilai,assign,kotak,label,ganti',
    text: 'Variabel itu nama yang nunjuk ke sebuah nilai. Tanda {{=}} berarti simpan, bukan sama kayak di matematika. Isinya boleh diganti kapan aja. Namanya harus mulai dari huruf atau garis bawah, lalu boleh diikuti angka, dan spasi atau tanda hubung tidak boleh dipakai.',
    analogy:
      'variabel kayak kotak berlabel: isinya bisa kamu ganti, tapi labelnya tetap nempel di situ.',
    ex: [
      {
        t: 'Simpan nilai, ganti lagi',
        p: 'nama = "Udin"\numur = 10\n\nprint(nama)\nprint(umur)\nprint(nama, "berumur", umur, "tahun")\n\numur = umur + 1\nprint("Setahun lagi:", umur)',
      },
    ],
  },
  {
    id: 'p-tipe',
    group: 'Dasar Python',
    title: 'Tipe data: int, float, str, bool',
    desc: 'Bedain angka, teks, dan True/False',
    kw: 'tipe data,int,float,str,bool,angka,teks,operator,tambah,bagi,modulo,type,pangkat,jenis nilai',
    text: 'Tiap nilai punya jenis: {{int}} bulatan, {{float}} desimal, {{str}} teks, {{bool}} cuma {{True}} atau {{False}}. Operator hitungnya {{+ - * /}}, pangkat {{**}}, bagi bulat {{//}}, sisa bagi {{%}}.',
    analogy:
      '{{int}} itu 3 bakso, {{float}} itu 3,5 bakso, {{str}} itu tulisan "3 bakso". Kelihatannya mirip, tapi buat dihitung beda jauh.',
    ex: [
      {
        t: 'Cek jenis nilai',
        p: 'print(type(7))\nprint(type(3.14))\nprint(type("halo"))\nprint(type(True))',
      },
      {
        t: 'Hitung-hitungan',
        p: 'print(10 + 3)\nprint(10 / 4)    # 2.5\nprint(10 // 4)   # 2\nprint(10 % 4)    # 2 (sisa bagi)\nprint(2 ** 5)    # 32',
      },
    ],
  },
  {
    id: 'p-string',
    group: 'Dasar Python',
    title: 'String dan f-string',
    desc: 'Olah teks, selipin variabel di kalimat',
    kw: 'string,teks,f-string,format,upper,lower,len,panjang,gabung,huruf besar,kalimat',
    text: '{{str}} itu teks. Ada {{upper()}} buat huruf besar, {{lower()}} buat huruf kecil, {{len()}} buat ngitung panjang. f-string (huruf f di depan) bikin kamu selipin variabel ke dalam teks pakai kurung kurawal. Tanda {{*}} di depan teks berarti mengulang teks itu sebanyak angka itu, jadi {{"a" * 3}} hasilnya {{"aaa"}}.',
    analogy:
      'f-string itu stiker nama: kalimatnya kamu nulis sekali, tapi nama yang ditempel bisa beda-bedakan tiap kali.',
    ex: [
      {
        t: 'Trik buat teks',
        p: 'kata = "Python"\nprint(kata.upper())\nprint(kata.lower())\nprint(len(kata))\nprint(kata[0])   # huruf pertama',
      },
      {
        t: 'f-string: selipin variabel di teks',
        p: 'nama = "Sari"\numur = 17\nprint(f"{nama} berumur {umur} tahun")',
      },
    ],
    tip: 'Method string yang lebih lengkap (upper, lower, strip, title, replace) ada di kategori Trik Praktis. Format angka seperti {{f"{nilai:,.2f}"}} juga dibahas di sana.',
  },
  {
    id: 'p-input',
    group: 'Input dan Konversi',
    title: 'input(): nanya ke pengguna',
    desc: 'Ambil jawaban dari keyboard, program nunggu',
    kw: 'input,masukan,tanya,keyboard,interaktif,ketik,jawaban,kasir,nunggu',
    text: '{{input()}} nampilin pertanyaan, nunggu kamu ngetik, terus ngambal jawabannya. Hasilnya SELALU berupa teks ({{str}}), walau yang kamu ketik itu angka.',
    analogy:
      'programmu jadi kasir yang nanya, "nama siapa?" Kamu jawab, dia catat. Nggak bisa jawab sendiri.',
    ex: [
      {
        t: 'Menyapa pengguna',
        n: 'Jalankan, ketik nama, terus tekan Enter. Di editor utama, kolom ketiknya muncul langsung di terminal.',
        p: 'nama = input("Siapa namamu? ")\nprint("Halo, " + nama + "!")',
      },
      {
        t: 'Cek jenis datanya',
        p: 'umur = input("Umurmu? ")\nprint(umur)\nprint(type(umur))   # str, bukan int',
      },
    ],
    tip: 'Karena hasil {{input()}} selalu teks, kamu perlu ubah dulu kalau mau ngitung. Itu materi berikutnya.',
  },
  {
    id: 'p-konversi',
    group: 'Input dan Konversi',
    title: 'Konversi tipe: int(), float(), str()',
    desc: 'Ubah satu jenis data ke jenis lain',
    kw: 'konversi,type conversion,casting,int,float,str,ubah tipe,angka,teks,desimal,ganti mata uang',
    text: '{{int()}} ubah ke bilangan bulat, {{float()}} ke desimal, {{str()}} ke teks. Gabungan {{input()}} dan {{int()}} itu kunci bikin program interaktif yang bisa ngitung.',
    analogy:
      'konversi tipe kayak ganti mata uang: rupiah ke dolar, tampilannya beda tapi angkanya tetep sama.',
    ex: [
      {
        t: 'Tiga pengubah paling sering dipake',
        p: 'print(int("5") + 5)          # 10\nprint(float("2.5") * 2)      # 5.0\nprint("Umur: " + str(17))    # teks digabung teks\nprint(int(7.9))              # 7 (dibulatkan ke bawah)',
      },
      {
        t: 'Ambil input, terus langsung hitung',
        n: 'Pola paling sering dipakai di program interaktif: ambil teks, ubah jadi angka, hitung.',
        p: 'angka = int(input("Masukkan angka: "))\nprint("Dua kali lipatnya:", angka * 2)\nprint("Kuadratnya:", angka ** 2)',
      },
    ],
    tip: 'Kalau teksnya bukan angka (mis. "abc"), {{int()}} bakal error. Cara nanganinnya ada di materi Exception handling.',
  },
  {
    id: 'p-banding',
    group: 'Operator dan Kondisi',
    title: 'Operator perbandingan: ==, !=, >, <',
    desc: 'Bandingkan dua nilai, hasilnya True atau False',
    kw: 'perbandingan,comparison,sama dengan,tidak sama,lebih besar,lebih kecil,==,!=,bandingkan,adu',
    text: 'Operator perbandingan ngeliat dua nilai lalu keluarannya {{True}} atau {{False}}. {{==}} berarti sama dengan, {{!=}} tidak sama, lalu {{>}} {{<}} {{>=}} {{<=}} buat lebih besar atau lebih kecil. Bedakan {{==}} buat membandingkan dengan {{=}} buat nyimpan nilai.',
    analogy:
      'ini adu tinggi badan: "kamu lebih tinggi dari aku?" Jawabannya ya atau tidak, nggak ada abu-abu.',
    ex: [
      {
        t: 'Bandingkan dua nilai',
        p: 'print(5 == 5)       # True\nprint(5 != 3)       # True\nprint(7 > 10)       # False\nprint(7 <= 7)       # True\nprint("a" == "A")   # False, huruf besar dan kecil dianggap beda',
      },
    ],
    tip: '{{==}} buat membandingkan, {{=}} buat nyimpen nilai. Tertukar keduanya itu kesalahan yang sering banget kepeleset.',
  },
  {
    id: 'p-logika',
    group: 'Operator dan Kondisi',
    title: 'Operator logika: and, or, not',
    desc: 'Gabung beberapa kondisi jadi satu',
    kw: 'logika,logical,and,or,not,dan,atau,bukan,gabung kondisi,boolean,syarat',
    text: '{{and}} benar kalau semuanya benar, {{or}} benar kalau salah satunya aja benar, {{not}} membalik {{True}} jadi {{False}} dan sebaliknya.',
    analogy:
      'syarat masuk kelas: harus punya kartu AND daftar bulan ini. Ada OR buat "atau udah bayar dulu".',
    ex: [
      {
        t: 'And, or, not',
        p: 'umur = 17\npunya_kartu = True\n\nprint(umur >= 17 and punya_kartu)   # True\nprint(umur < 17 or punya_kartu)     # True\nprint(not punya_kartu)              # False',
      },
      {
        t: 'Contoh dipakai di if',
        p: 'jam = 20\n\nif jam >= 6 and jam < 18:\n    print("Siang")\nelse:\n    print("Malam")',
      },
    ],
  },
  {
    id: 'p-kondisi',
    group: 'Operator dan Kondisi',
    title: 'if / elif / else: ambil keputusan',
    desc: 'Program muter jalannya sendiri',
    kw: 'if,elif,else,kondisi,percabangan,jika,indentasi,bandingkan,keputusan',
    text: 'Python ngecek kondisi dari atas ke bawah, terus ngejalanin blok pertama yang bener. Perhatiin indentasi (geser ke dalam) di dalam blok. Itu bukan hiasan, itu aturan Python.',
    analogy: 'kasir ngecek voucher: kalo ada diskon ya dipakain, kalo nggak ya harga normal.',
    ex: [
      {
        t: 'Cek nilai, pilih jalannya',
        p: 'nilai = 78\n\nif nilai >= 85:\n    print("A")\nelif nilai >= 70:\n    print("B")\nelse:\n    print("Perlu belajar lagi")',
      },
    ],
    tip: 'Perbandingan sama dengan ditulis {{==}}, bukan {{=}}. Satu {{=}} itu buat nyimpen nilai.',
  },
  {
    id: 'p-loop',
    group: 'Perulangan',
    title: 'Perulangan: for dan while',
    desc: 'Ulangi kode tanpa nulis ulang',
    kw: 'for,while,loop,perulangan,range,ulang,iterasi,bolak-balik',
    text: '{{for}} ngulang blok kode buat tiap item, {{range(n)}} nghasilin angka dari 0 sampai n-1. {{while}} ngulang selama kondisinya masih bener.',
    analogy:
      'nyapu lantai: kamu bolak-balik sampai nggak ada debu lagi. Bedanya, program kamu bolak-balik sampai kondisinya berhenti.',
    ex: [
      {
        t: '{{for}} plus {{range}}',
        p: 'for i in range(5):\n    print("Putaran", i)\n\nbuah = ["apel", "jeruk", "mangga"]\nfor b in buah:\n    print(b.upper())',
      },
      {
        t: '{{while}}: ulangi selama masih bener',
        p: 'hitung = 3\nwhile hitung > 0:\n    print(hitung)\n    hitung = hitung - 1\nprint("Selesai!")',
      },
    ],
  },
  {
    id: 'p-list',
    group: 'Koleksi Data',
    title: 'List: daftar nilai',
    desc: 'Simpan banyak nilai dalam satu daftar',
    kw: 'list,daftar,array,append,len,index,isi,urutan,playlist',
    text: 'List itu daftar nilai di dalam kurung siku. Nomor urutannya (index) mulai dari 0, bukan 1. {{append}} nambah item di belakang, {{len}} ngasih jumlah item.',
    analogy:
      'list itu playlist lagu: ada nomor urut, dan kamu bisa nambah lagu baru di paling akhir.',
    ex: [
      {
        t: 'Bikin list dan main-main',
        p: 'buah = ["apel", "jeruk"]\nbuah.append("mangga")\n\nprint(buah[0])\nprint(len(buah))\nprint(buah)',
      },
    ],
  },
  {
    id: 'p-list-method',
    group: 'Koleksi Data',
    title: 'Method buat list',
    desc: 'append, remove, pop, sort',
    kw: 'list,method,append,remove,pop,sort,insert,hapus,urutkan,tambah,reverse,rapi',
    text: 'List punya banyak method bawaan. {{append}} nambah item di belakang, {{remove}} hapus item berdasarkan nilainya, {{pop}} ambil sekaligus hapus (default yang terakhir), dan {{sort}} ngurutin isinya.',
    analogy:
      'method list itu tombol di rak kertas: ada tombol tambah, ambil, dan rapihin berdasar abjad.',
    ex: [
      {
        t: 'Tambah, hapus, ambil',
        p: 'buah = ["jeruk", "apel"]\nbuah.append("mangga")\nbuah.remove("apel")\nprint(buah)\n\nterakhir = buah.pop()\nprint(terakhir, buah)',
      },
      {
        t: 'Ngeurutin isi list',
        p: 'angka = [3, 1, 2]\nangka.sort()\nprint(angka)\n\nangka.sort(reverse=True)\nprint(angka)',
      },
    ],
  },
  {
    id: 'p-tuple-set',
    group: 'Koleksi Data',
    title: 'Tuple dan set',
    desc: 'Dua koleksi data lainnya',
    kw: 'tuple,set,himpunan,unik,tidak bisa diubah,immutable,duplikat,koleksi,absen',
    text: 'Tuple mirip list tapi gabisa diubah setelah dibikin (pakai kurung biasa). Set itu kumpulan nilai unik tanpa urutan (pakai kurung kurawal): nilai yang sama otomatis cuma disimpan sekali.',
    analogy:
      'tuple itu tanggal ulang tahun: sudah ya, ga bisa diganti. Set itu daftar hadir: satu nama cuma boleh muncul sekali, urutan nggak penting.',
    ex: [
      {
        t: 'Contoh tuple',
        p: 'titik = (3, 4)\nprint(titik[0])\nprint(len(titik))\n# titik[0] = 9   <- error, tuple tidak bisa diubah',
      },
      {
        t: 'Contoh set',
        p: 'tag = {"python", "web", "python"}\nprint(tag)            # "python" hanya muncul sekali\n\ntag.add("css")\nprint("web" in tag)   # True\nprint(len(tag))',
      },
    ],
    tip: 'Mau buang duplikat dari sebuah list? Ubah dulu ke set: {{set(daftar)}}.',
  },
  {
    id: 'p-dict',
    group: 'Koleksi Data',
    title: 'Dictionary: kunci dan nilai',
    desc: 'Simpen data lengkap satu hal',
    kw: 'dictionary,dict,kamus,kunci,nilai,key,value,pasangan,kurung kurawal,data',
    text: 'Dictionary nyimpen data berpasangan: kunci dan nilainya, ditulis dalam kurung kurawal. Ambil nilainya lewat kuncinya, mirip buka kamus.',
    analogy:
      'dictionary itu kamus: kata kunci di kiri, artinya di kanan. Mau cek "umur" tinggal buka halaman itu.',
    ex: [
      {
        t: 'Simpen data, terus baca lagi',
        p: 'siswa = {"nama": "Sari", "umur": 17}\n\nprint(siswa["nama"])\nsiswa["kelas"] = "XI"\nprint(siswa)\n\nfor kunci in siswa:\n    print(kunci, "=", siswa[kunci])',
      },
    ],
  },
  {
    id: 'p-dict-method',
    group: 'Koleksi Data',
    title: 'Method buat dictionary',
    desc: 'keys, values, items, get',
    kw: 'dictionary,dict,method,keys,values,items,get,kunci,nilai,kamus,baca',
    text: '{{keys()}} ngasih semua kunci, {{values()}} semua nilai, dan {{items()}} pasangan kunci dan nilainya (enak dipakai di {{for}}). {{get()}} ambil nilai tanpa error kalau kuncinya ternyata nggak ada.',
    analogy:
      '{{get()}} itu nanya "nama kamu siapa?" yang kalau dijawab "ga ada" dia nggak panik, dia punya jawaban cadangan.',
    ex: [
      {
        t: 'Baca semua isi dictionary',
        p: 'siswa = {"nama": "Sari", "umur": 17}\n\nprint(siswa.keys())\nprint(siswa.values())\n\nfor kunci, nilai in siswa.items():\n    print(kunci, "=", nilai)',
      },
      {
        t: 'get() buat kunci yang belum ada',
        p: 'siswa = {"nama": "Sari"}\n\nprint(siswa.get("nama"))\nprint(siswa.get("kelas", "belum ada"))   # nilai cadangan\n# print(siswa["kelas"])  <- KeyError',
      },
    ],
  },
  {
    id: 'p-fungsi',
    group: 'Fungsi',
    title: 'Fungsi (def): kode yang bisa dipanggil',
    desc: 'Tulis sekali, pakai berulang',
    kw: 'fungsi,def,return,parameter,argumen,panggil,function,resep,pakai ulang',
    text: 'Fungsi itu resep yang dikasih nama. Tulis sekali pakai {{def}}, panggil kapan aja. Fungsi bisa nerima bahan (parameter) dan ngeluarin hasil lewat {{return}}.',
    analogy: 'fungsi itu resep di teve: sekali nulis, tinggal sebut namanya tiap mau masak.',
    ex: [
      {
        t: 'Buat fungsi sendiri',
        p: 'def sapa(nama):\n    return "Halo, " + nama + "!"\n\nprint(sapa("Sari"))\nprint(sapa("Budi"))',
      },
      {
        t: 'Fungsi dengan dua parameter',
        p: 'def luas(panjang, lebar):\n    return panjang * lebar\n\nprint(luas(4, 5))',
      },
    ],
  },
  {
    id: 'p-param',
    group: 'Fungsi',
    title: 'Parameter dan argument',
    desc: 'Memberi bahan ke fungsi',
    kw: 'parameter,argument,argumen,default,keyword,fungsi,kirim,bahan,pesan',
    text: 'Parameter itu nama bahan yang diminta fungsi (ditulis di kurung pas bikin). Argument itu nilai sungguhan yang kamu kirim waktu manggil. Parameter boleh ada nilai bawaan, argument boleh dikirim lewat namanya.',
    analogy:
      'pesan makanan: parameter itu pesanannya ("nasi goreng"), argument itu isi pesanannya ("level 3, pedas").',
    ex: [
      {
        t: 'Parameter yang punya nilai bawaan',
        p: 'def sapa(nama, sapaan="Halo"):\n    print(sapaan + ", " + nama + "!")\n\nsapa("Sari")\nsapa("Budi", "Selamat pagi")',
      },
      {
        t: 'Kirim argument pakai nama',
        p: 'def luas(panjang, lebar):\n    print(panjang * lebar)\n\nluas(4, 5)\nluas(lebar=2, panjang=10)   # urutan bebas kalau pakai nama',
      },
    ],
  },
  {
    id: 'p-return',
    group: 'Fungsi',
    title: 'return: ngeluarin hasil fungsi',
    desc: 'Balikin hasil supaya bisa dipakai lagi',
    kw: 'return,kembalikan,hasil,none,nilai balik,fungsi,balik,kembang',
    text: '{{print}} cuma nampilin, {{return}} ngirim hasil keluar dari fungsi biar bisa disimpan atau dipakai lagi. Begitu {{return}} jalan, fungsi langsung berhenti. Fungsi tanpa {{return}} ngasih {{None}} (artinya: nggak ada nilai).',
    analogy:
      'return itu kasir yang ngasih balik kembalian pas bayar: tanpa itu, belanjaan kamu cuma "dibeli", nggak sampai tangan.',
    ex: [
      {
        t: 'Fungsi yang ngasih nilai',
        p: 'def kali(a, b):\n    return a * b\n\nhasil = kali(4, 5)\nprint(hasil + 1)   # hasilnya bisa dipakai lagi',
      },
      {
        t: 'Return di beberapa tempat',
        p: 'def cek_umur(umur):\n    if umur >= 17:\n        return "Dewasa"\n    return "Belum dewasa"\n\nprint(cek_umur(20))\nprint(cek_umur(10))',
      },
      {
        t: 'Kalau nggak ada return',
        p: 'def sapa():\n    print("hai")\n\nhasil = sapa()\nprint(hasil)   # None',
      },
    ],
    tip: 'Fungsi yang cuma mencetak susah dipakai ulang. Biasain fungsi ngasih nilai lewat {{return}}, lalu cetak di luar.',
  },
  {
    id: 'p-scope',
    group: 'Fungsi',
    title: 'Scope: lokal dan global',
    desc: 'Di mana variabel bisa dipakai',
    kw: 'scope,lokal,global,local,variabel,jangkauan,global keyword,papan pengumuman',
    text: 'Variabel yang dibikin di dalam fungsi cuma hidup di fungsi itu (lokal). Variabel di luar semua fungsi bersifat global dan bisa dibaca dari mana aja. Kalau fungsi perlu MENGUBAH variabel global, tulis {{global}} di dalamnya.',
    analogy:
      'variabel lokal itu nota di dalam dompet yang kamu pegang: orang lain nggak bisa lihat. Yang global itu papan pengumuman kelas.',
    ex: [
      {
        t: 'Lokal vs global',
        p: 'nama = "global"\n\ndef tes():\n    nama = "lokal"      # variabel baru, hanya hidup di dalam fungsi\n    print(nama)\n\ntes()\nprint(nama)            # tetap "global"',
      },
      {
        t: 'Ubah variabel global dari dalam fungsi',
        p: 'hitung = 0\n\ndef tambah():\n    global hitung\n    hitung += 1\n\ntambah()\ntambah()\nprint(hitung)',
      },
      {
        t: 'Variabel lokal nggak bisa dipake di luar',
        n: 'Baris terakhir sengaja bikin error. Di editor utama, cek tab Problems buat penjelasannya.',
        p: 'def tes():\n    rahasia = 42\n\ntes()\nprint(rahasia)',
      },
    ],
    tip: 'Sebisa mungkin kirim data lewat parameter dan {{return}}, bukan lewat variabel global. Kodemu jadi lebih gampang dilacak.',
  },
  {
    id: 'p-except',
    group: 'Menangani Error',
    title: 'try, except, finally',
    desc: 'Tangani error tanpa program mati',
    kw: 'try,except,finally,error,exception,tangkap,valueerror,zerodivisionerror,raise,jaring pengaman',
    text: 'Kalau satu baris bikin error, program langsung berhenti. Dengan {{try}} dan {{except}}, kamu nyoba kode yang berisiko sambil siapin rencana cadangan. {{finally}} selalu jalan di akhir, berhasil atau nggak.',
    analogy:
      'try-except itu jaring pengaman buat main seluncur: kalau jatuh, masih ada yang nyelametin sebelum PROGRAM mati total.',
    ex: [
      {
        t: 'Tangkap error pakai try-except',
        p: 'try:\n    angka = int("abc")\nexcept ValueError:\n    print("Itu bukan angka!")\nfinally:\n    print("Selesai dicoba")',
      },
      {
        t: 'Input yang nggak bikin crash',
        n: 'Coba ketik huruf dulu, lalu coba lagi dengan angka kedua 0.',
        p: 'try:\n    a = int(input("Angka pertama: "))\n    b = int(input("Angka kedua: "))\n    print("Hasil bagi:", a / b)\nexcept ValueError:\n    print("Masukkan angka saja ya.")\nexcept ZeroDivisionError:\n    print("Tidak bisa dibagi nol.")',
      },
    ],
    tip: 'Tangkap jenis error yang spesifik (mis. {{ValueError}}), jangan {{except}} kosong. Error yang disembunyiin susah dicari.',
  },
  {
    id: 'p-module',
    group: 'Module',
    title: 'Module dan import',
    desc: 'Pakai kode yang udah ditulis orang lain',
    kw: 'module,import,from,math,random,library,pustaka,paket,lemari alat',
    text: 'Module itu file berisi kode siap pakai. {{import}} nyambutnya ke programmu, lalu kamu manggil isinya lewat {{nama.module}}. Python udah punya banyak module bawaan, misalnya {{math}} buat hitungan dan {{random}} buat angka acak.',
    analogy:
      'module itu lemari alat: kamu nggak bikin obeng sendiri, tinggal ambil yang udah ada di lemari.',
    ex: [
      {
        t: 'Isi module math',
        p: 'import math\n\nprint(math.sqrt(16))\nprint(math.pi)\nprint(math.ceil(4.2))',
      },
      {
        t: 'Ambil isi module langsung',
        p: 'from random import randint\n\nprint(randint(1, 6))   # lempar dadu, hasilnya beda tiap Run',
      },
    ],
    tip: 'File .py buatanmu sendiri juga bisa di-import. Di editor utama, buat file baru lewat tombol +, misalnya alat.py, lalu tulis {{import alat}} di main.py.',
  },
  {
    id: 'p-str-method',
    group: 'Trik Praktis',
    title: 'Metode string: upper, lower, strip, title, replace',
    desc: 'Bikin teks rapi: huruf besar, huruf kecil, buang spasi',
    kw: 'string method,upper,lower,strip,title,capitalize,replace,trim,spasi,huruf besar,huruf kecil,rapi,bersih,case',
    text: 'Teks di Python punya banyak method buat ngolah isinya. {{upper()}} jadi huruf besar semua, {{lower()}} huruf kecil semua, {{title()}} huruf awal tiap kata jadi besar, {{strip()}} buang spasi kosong di awal dan akhir, dan {{replace()}} ganti potongan teks. Semua method string nggak mengubah aslinya, tapi ngasih string baru, jadi hasilnya harus kamu simpan atau cetak.',
    analogy:
      'kayak ngetik ulang di keyboard sambil tahan shift: teks aslinya tetap nempel di kertas, kamu cuma nulis versi barunya.',
    ex: [
      {
        t: 'Ubah huruf',
        p: 'nama = "sARI andriani"\n\nprint(nama.upper())\nprint(nama.lower())\nprint(nama.title())\nprint(nama.capitalize())\n\n# hasil method nggak mengubah teks aslinya\nprint(nama)',
      },
      {
        t: 'Bersihin spasi dan ganti kata',
        p: 'ketik = "  halo dunia  "\nprint(f"[{ketik}]")\nprint(f"[{ketik.strip()}]")   # spasi tepi dibuang\n\nucapan = "halo, teman"\nprint(ucapan.replace("halo", "hai"))',
      },
    ],
    tip: 'Spasi yang nggak sengaja ikut masuk dari {{input()}} sering bikin program error. Panggil {{.strip()}} dulu sebelum isinya diubah jadi angka.',
  },
  {
    id: 'p-str-split',
    group: 'Trik Praktis',
    title: 'split() dan join(): memecah dan menggabungkan teks',
    desc: 'Pecah kalimat jadi daftar, gabung daftar jadi kalimat',
    kw: 'split,join,pisah,gabung,pecah,list,kalimat,kata,separator,pemisah,komma,baris',
    text: '{{split()}} memecah satu string jadi list. Tanpa argumen, pemecahnya spasi; kalau dikasih argumen, misalnya {{split(",")}}, dipecah berdasarkan tanda itu. Sebaliknya {{join()}} menggabungkan list of string jadi satu string, dan pemisahnya ditulis di depan titik: {{", ".join(daftar)}}.',
    analogy: 'kayak motong kue jadi beberapa bagian, terus nempel lagi baris-baris di piring.',
    ex: [
      {
        t: 'Memecah teks jadi list',
        p: 'kalimat = "saya belajar python setiap hari"\nkata = kalimat.split()\n\nprint(kata)\nprint(len(kata))\n\ndata = "apel,jeruk,mangga"\nprint(data.split(","))',
      },
      {
        t: 'Menggabungkan list jadi teks',
        p: 'nama = ["Sari", "Budi", "Putri"]\nprint(", ".join(nama))\nprint(" dan ".join(nama))\n\nbaris = ["nama: Sari", "umur: 17"]\nprint("\\n".join(baris))',
      },
    ],
    tip: '{{split()}} selalu ngasih list, walau teksnya cuma satu kata. Cek dulu isi listnya sebelum dipakai.',
  },
  {
    id: 'p-format',
    group: 'Trik Praktis',
    title: 'Format angka: ribuan, desimal, dan perataan',
    desc: 'Tampilan angka rapi pakai format spec di f-string',
    kw: 'format,ribuan,thousands,desimal,format spec,perataan,ratakan,kolom,placeholder,kurung kurawal,dua digit,f-string',
    text: 'f-string bisa dikasih instruksi format di dalam kurung kurawal, ditulis setelah tanda titik dua. Contoh: {{f"{harga:,}"}} buat pemisah ribuan, {{f"{nilai:.2f}"}} buat dua digit di belakang koma, {{f"{nama:>10}"}} buat rata kanan, dan {{f"{nama:<10}"}} buat rata kiri. Instruksi bisa digabung, misalnya {{f"{nilai:,.2f}"}} buat ribuan sekaligus dua desimal.',
    analogy:
      'kayak ngeprint struk: angkanya nggak berubah, tapi merapihin tampilan biar enak dibaca.',
    ex: [
      {
        t: 'Pemisah ribuan',
        p: 'harga = 1250000\npenghasilan = 3500000\n\nprint(f"Harga: {harga:,}")\nprint(f"Penghasilan: {penghasilan:,} rupiah")\n\n# tanpa format, angkanya panjang banget\nprint(harga)',
      },
      {
        t: 'Desimal dan perataan kolom',
        p: 'nilai = 87.4567\nprint(f"Nilai: {nilai:.2f}")\nprint(f"Nilai: {nilai:.4f}")\n\nnama = "Sari"\nprint(f"{nama:>10}|")   # rata kanan\nprint(f"{nama:<10}|")   # rata kiri\nprint(f"{nama:^10}|")   # di tengah',
      },
      {
        t: 'Cara lama: format()',
        p: 'harga = 1250000\nprint("Harga: {:,}".format(harga))\nprint("Harga: {:,.2f}".format(1250000.5))',
      },
    ],
    tip: 'Format ribuan buat desimal juga bisa: {{f"{nilai:,.2f}"}} menghasilkan 1,250,000.50.',
  },
  {
    id: 'p-bulat',
    group: 'Trik Praktis',
    title: 'round() dan pembulatan angka',
    desc: 'Bulatkan angka, plus ceil, floor, dan abs',
    kw: 'round,pembulatan,membulatkan,bulat,ceil,floor,abs,nilai mutlak,desimal,genap,bulat ke atas,bulat ke bawah',
    text: '{{round()}} membulatkan angka ke bilangan bulat terdekat, dan bisa diberi jumlah digit: {{round(3.14159, 2)}} hasilnya 3.14. Perhatiin, {{round()}} membulatkan ke angka genap kalau persis di tengah, jadi {{round(2.5)}} = 2 dan {{round(3.5)}} = 4. Kalau mau pasti ke atas atau ke bawah, pakai {{math.ceil()}} dan {{math.floor()}}, sedangkan {{abs()}} mengubah angka jadi nilai mutlak (nggak ada tanda minus).',
    analogy:
      'kayak nyusun dompet: sisa receh dibulatkan biar enak dihitung, dan jumlah uangnya selalu positif.',
    ex: [
      {
        t: 'Membulatkan angka',
        p: 'print(round(3.7))     # 4\nprint(round(3.2))     # 3\nprint(round(3.14159, 2))   # 3.14\nprint(round(3.14159, 4))   # 3.1416',
      },
      {
        t: 'Ke atas, ke bawah, dan nilai mutlak',
        p: 'import math\n\nprint(math.ceil(4.2))    # 5, ke atas\nprint(math.floor(4.8))   # 4, ke bawah\nprint(abs(-7))           # 7',
      },
      {
        t: 'Membulatkan hasil rata-rata',
        p: 'nilai = [80, 90, 75, 85, 83]\nrata = sum(nilai) / len(nilai)\n\nprint(rata)            # 82.6\nprint(round(rata))     # 83\nprint(round(rata, 1))  # 82.6',
      },
    ],
    tip: 'Pembulatan ke genap itu berlaku juga buat nilai rapor: {{round(82.5)}} = 82. Kalau mau selalu ke atas, pakai {{math.floor(x + 0.5)}}.',
  },
  {
    id: 'p-bawaan',
    group: 'Trik Praktis',
    title: 'Fungsi bawaan yang jarang dipakai',
    desc: 'sum, min, max, sorted, any, all',
    kw: 'sum,min,max,sorted,any,all,bawaan,builtin,fungsi bawaan,agregat,sort,filter,terbesar,terkecil,jumlah,rata rata',
    text: 'Python punya banyak fungsi bawaan yang bisa langsung dipanggil tanpa import. Yang paling sering kepake: {{sum()}} menjumlahkan isi list, {{min()}} dan {{max()}} cari yang terkecil dan terbesar, {{sorted()}} ngasih list baru yang udah keurutan tanpa mengubah list aslinya, {{any()}} bernilai True kalau ada satu saja isinya benar, dan {{all()}} True kalau semuanya benar. {{len()}} buat ngitung jumlah item sudah kamu kenal.',
    analogy:
      'kayak perkakas di laci kerja: udah tersedia, tinggal ambil, nggak perlu bikin sendiri.',
    ex: [
      {
        t: 'Ringkasan angka',
        p: 'nilai = [80, 90, 75, 85]\n\nprint(sum(nilai))\nprint(max(nilai))\nprint(min(nilai))\nprint(sum(nilai) / len(nilai))\nprint(sum(nilai, start=100))   # 430, angka 100 ikut dijumlahkan',
      },
      {
        t: 'Mengurutkan tanpa mengubah list asal',
        p: 'nama = ["Sari", "budi", "Putri", "Andi"]\n\nprint(sorted(nama))\nprint(sorted(nama, key=str.lower))   # abaikan huruf besar kecil\nprint(sorted(nama, key=len))           # urut dari yang terpendek\nprint(nama)                            # list asal tetap sama',
      },
      {
        t: 'any() dan all()',
        p: 'nilai = [80, 90, 75, 85]\n\nprint(any(n < 80 for n in nilai))   # True, ada yang di bawah 80\nprint(all(n >= 70 for n in nilai))  # True, semua di atas 70\nprint(all(n >= 80 for n in nilai))  # False, ada yang 75',
      },
    ],
    tip: '{{sorted()}} ngasih list baru, list aslinya nggak berubah. Kalau mau list asal ikut keurut, pakai {{daftar.sort()}}.',
  },
  {
    id: 'p-proj-sapa',
    group: 'Proyek Kecil',
    title: 'Proyek: program nyapa',
    desc: 'Program yang nanya lalu ngerespon',
    kw: 'proyek,latihan,interaktif,input,sapa,f-string,ktp,umur,bot,ngobrol',
    text: 'Ini program interaktif pertamamu. Kita build selangkah demi selangkah, pakai {{input()}}, {{int()}}, f-string, dan {{if}} yang udah kamu pelajari.',
    analogy:
      'kamu bikin bot chat pertama: dia nanya dulu, baru jawab. Sama persis kayak ngobrol sama orang.',
    ex: [
      {
        t: 'Langkah 1: nanya nama dulu',
        p: 'nama = input("Siapa namamu? ")\nprint(f"Halo, {nama}!")',
      },
      {
        t: 'Langkah 2: nanya umur, terus itung',
        p: 'nama = input("Siapa namamu? ")\numur = int(input("Berapa umurmu? "))\n\nprint(f"Halo, {nama}!")\nprint(f"Tahun depan kamu berumur {umur + 1} tahun.")',
      },
      {
        t: 'Langkah 3: jawab sesuai umurnya',
        p: 'nama = input("Siapa namamu? ")\numur = int(input("Berapa umurmu? "))\n\nprint(f"Halo, {nama}!")\nif umur >= 17:\n    print("Kamu sudah boleh membuat KTP.")\nelse:\n    print(f"{17 - umur} tahun lagi kamu boleh membuat KTP.")',
      },
    ],
    tip: 'Tantangan: tambahin pertanyaan kota asal, lalu tampilin di kalimat sapaan.',
  },
  {
    id: 'p-proj-kalkulator',
    group: 'Proyek Kecil',
    title: 'Proyek: kalkulator sederhana',
    desc: 'Terima dua angka dan satu operator',
    kw: 'proyek,latihan,kalkulator,hitung,input,float,if,elif,try,except,hitung manual',
    text: 'Kita bikin kalkulator yang nerima dua angka dan satu operator. Kamu bakal ngegabungin {{input()}}, {{float()}}, {{if}} / {{elif}}, lalu bikinnya tahan salah ketik dengan {{try}} dan {{except}}.',
    analogy:
      'kalkulator HP tapi versinya kamu nulis sendiri: angka, tanda, sama hasil. Bedanya, kalkulator kamu nggak mau crash pas kamu ketik "abc".',
    ex: [
      {
        t: 'Langkah 1: kalkulator paling simpel',
        p: 'a = float(input("Angka pertama: "))\nop = input("Operator (+ - * /): ")\nb = float(input("Angka kedua: "))\n\nif op == "+":\n    print(a + b)\nelif op == "-":\n    print(a - b)\nelif op == "*":\n    print(a * b)\nelif op == "/":\n    print(a / b)\nelse:\n    print("Operator tidak dikenal")',
      },
      {
        t: 'Langkah 2: dibungkus fungsi, tahan salah ketik',
        n: 'Coba bagi dengan 0, atau ketik huruf buat angkanya.',
        p: 'def hitung(a, op, b):\n    if op == "+":\n        return a + b\n    if op == "-":\n        return a - b\n    if op == "*":\n        return a * b\n    if op == "/":\n        return a / b\n    raise ValueError("Operator tidak dikenal")\n\ntry:\n    a = float(input("Angka pertama: "))\n    op = input("Operator (+ - * /): ")\n    b = float(input("Angka kedua: "))\n    print("Hasil:", hitung(a, op, b))\nexcept ZeroDivisionError:\n    print("Tidak bisa dibagi nol.")\nexcept ValueError as e:\n    print("Input tidak valid:", e)',
      },
    ],
    tip: 'Tantangan: tambahin operator ** (pangkat) dan % (sisa bagi).',
  },
  {
    id: 'p-proj-tebak',
    group: 'Proyek Kecil',
    title: 'Proyek: game tebak angka',
    desc: 'Game dengan tebakan dan petunjuk',
    kw: 'proyek,latihan,game,tebak angka,random,while,break,input,perulangan,rahasia',
    text: 'Komputer milih angka rahasia, kamu tebak sampai benar. Proyek ini pakai {{random}}, {{while}}, {{break}}, dan perbandingan yang udah kamu pelajari.',
    analogy:
      'kamu bikin game arisan di kelas: semua orang nebak, komputer ngasih petunjuk "lebih besar" atau "lebih kecil" sampai ada yang jackpot.',
    ex: [
      {
        t: 'Langkah 1: game simpel',
        n: 'Tebakan kamu masukin satu-satu. Terus tebak sampai ketemu.',
        p: 'import random\n\nrahasia = random.randint(1, 10)\npercobaan = 0\n\nwhile True:\n    tebakan = int(input("Tebak angka 1-10: "))\n    percobaan += 1\n    if tebakan == rahasia:\n        print(f"Benar! Kamu butuh {percobaan} kali.")\n        break\n    elif tebakan < rahasia:\n        print("Terlalu kecil")\n    else:\n        print("Terlalu besar")',
      },
      {
        t: 'Langkah 2: aman dari salah ketik',
        p: 'import random\n\nrahasia = random.randint(1, 10)\npercobaan = 0\n\nwhile True:\n    teks = input("Tebak angka 1-10: ")\n    if not teks.isdigit():\n        print("Ketik angka saja ya.")\n        continue\n    tebakan = int(teks)\n    percobaan += 1\n    if tebakan == rahasia:\n        print(f"Benar! Kamu butuh {percobaan} kali.")\n        break\n    print("Terlalu kecil" if tebakan < rahasia else "Terlalu besar")',
      },
    ],
    tip: 'Tantangan: batasi jumlah tebakan jadi 5 kali, lalu kasih tahu angka rahasianya kalau kalah.',
  },
  {
    id: 'p-proj-nilai',
    group: 'Proyek Kecil',
    title: 'Proyek: rata-rata nilai',
    desc: 'Olah banyak angka sekaligus',
    kw: 'proyek,latihan,rata-rata,nilai,list,fungsi,sum,len,max,min,while,rekap',
    text: 'Kita hitung rata-rata, nilai tertinggi, dan nilai terendah dari sekumpulan angka. Proyek ini nggabungin list, fungsi, {{return}}, dan perulangan.',
    analogy:
      'kamu mau rekap nilai ujian sekelas: totalnya, rata-ratanya, siapa yang paling tinggi. Nah, program yang ngitung itu.',
    ex: [
      {
        t: 'Langkah 1: fungsi buat list yang udah ada',
        p: 'def rata_rata(daftar):\n    return sum(daftar) / len(daftar)\n\nnilai = [80, 90, 75, 85]\nprint("Rata-rata:", rata_rata(nilai))\nprint("Tertinggi:", max(nilai))\nprint("Terendah:", min(nilai))',
      },
      {
        t: 'Langkah 2: nilai diketik sendiri',
        n: 'Ketik nilai satu per satu. Kosongin aja lalu Enter kalau udah selesai.',
        p: 'def rata_rata(daftar):\n    return sum(daftar) / len(daftar)\n\nnilai = []\nwhile True:\n    teks = input("Nilai (kosongkan untuk selesai): ")\n    if teks == "":\n        break\n    nilai.append(int(teks))\n\nif nilai:\n    print("Rata-rata:", rata_rata(nilai))\n    print("Tertinggi:", max(nilai))\n    print("Terendah:", min(nilai))\nelse:\n    print("Belum ada nilai.")',
      },
    ],
    tip: 'Tantangan: urutin nilainya dengan {{sort}} dan tampilin dari yang terbesar.',
  },
  {
    id: 'p-proj-todo',
    group: 'Proyek Kecil',
    title: 'Proyek: daftar tugas di terminal',
    desc: 'Program menu yang jalan terus',
    kw: 'proyek,latihan,todo,daftar tugas,menu,list,append,remove,while,enumerate,catatan',
    text: 'Program berbasis menu yang jalan terus sampai kamu pilih keluar. Kamu bakal pake list, {{append}}, {{pop}}, {{while}}, dan {{enumerate}} buat memberi nomor.',
    analogy:
      'kamu bikin aplikasi catatan sendiri di terminal: menu di depan, daftar tugas di belakang, tinggal pilih mau nambah apa.',
    ex: [
      {
        t: 'Daftar tugas plus menu',
        n: 'Coba urut: tambah, lihat, hapus, baru keluar.',
        p: 'tugas = []\n\nwhile True:\n    perintah = input("tambah / lihat / hapus / keluar: ")\n\n    if perintah == "tambah":\n        tugas.append(input("Tugas baru: "))\n    elif perintah == "lihat":\n        if not tugas:\n            print("Belum ada tugas.")\n        for no, isi in enumerate(tugas, start=1):\n            print(f"{no}. {isi}")\n    elif perintah == "hapus":\n        nomor = int(input("Nomor yang dihapus: "))\n        print("Dihapus:", tugas.pop(nomor - 1))\n    elif perintah == "keluar":\n        print("Sampai jumpa!")\n        break\n    else:\n        print("Perintah tidak dikenal.")',
      },
    ],
    tip: 'Tantangan: tanganin nomor yang nggak ada dengan {{try}} dan {{except}} {{IndexError}}.',
  },
];

export const PY_CATEGORIES = [
  'Dasar Python',
  'Input dan Konversi',
  'Operator dan Kondisi',
  'Perulangan',
  'Koleksi Data',
  'Fungsi',
  'Menangani Error',
  'Module',
  'Trik Praktis',
  'Proyek Kecil',
];

// Urutan topik Python di dalam kategori. Topik yang tidak terdaftar mengikuti urutan array lessons.
export const LESSON_ORDER = [
  'p-print',
  'p-comment',
  'p-variabel',
  'p-tipe',
  'p-string',
  'p-input',
  'p-konversi',
  'p-banding',
  'p-logika',
  'p-kondisi',
  'p-loop',
  'p-list',
  'p-list-method',
  'p-tuple-set',
  'p-dict',
  'p-dict-method',
  'p-fungsi',
  'p-param',
  'p-return',
  'p-scope',
  'p-except',
  'p-module',
  'p-str-method',
  'p-str-split',
  'p-format',
  'p-bulat',
  'p-bawaan',
  'p-proj-sapa',
  'p-proj-kalkulator',
  'p-proj-tebak',
  'p-proj-nilai',
  'p-proj-todo',
];

// Kemampuan yang dibangun tiap topik (Web dan Python). Topik tanpa entri di sini tidak menampilkan baris kemampuan.
export const GOALS: Record<string, string> = {
  'p-print': 'menampilkan hasil program ke terminal',
  'p-comment': 'menulis catatan di kode tanpa memengaruhi program',
  'p-variabel': 'menyimpan nilai dan mengganti isinya kapan saja',
  'p-tipe': 'membedakan angka, teks, dan True/False, lalu menghitung dengannya',
  'p-string': 'mengolah teks dan menyisipkan variabel ke dalam kalimat',
  'p-input': 'membuat program yang bertanya ke pengguna dan menunggu jawabannya',
  'p-konversi': 'mengubah jawaban input() menjadi angka agar bisa dihitung',
  'p-banding': 'membandingkan dua nilai dan mendapat jawaban True atau False',
  'p-logika': 'menggabungkan beberapa syarat sekaligus',
  'p-kondisi': 'membuat program mengambil keputusan sendiri',
  'p-loop': 'mengulang pekerjaan tanpa menulis kode berkali-kali',
  'p-list': 'menyimpan banyak nilai dalam satu daftar dan mengambilnya lagi',
  'p-list-method': 'menambah, menghapus, dan mengurutkan isi list',
  'p-tuple-set': 'memilih jenis koleksi yang tepat: tuple untuk data tetap, set untuk data unik',
  'p-dict': 'menyimpan data lengkap tentang satu hal (mis. satu siswa)',
  'p-dict-method': 'menelusuri dan membaca isi dictionary dengan aman',
  'p-fungsi': 'membungkus kode agar bisa dipakai berulang',
  'p-param': 'membuat fungsi yang menerima bahan berbeda-beda',
  'p-return': 'membuat fungsi yang menghasilkan nilai untuk dipakai lagi',
  'p-scope': 'tahu di mana sebuah variabel bisa dipakai',
  'p-except': 'membuat programmu tidak berhenti total saat ada input yang salah',
  'p-module': 'memakai fungsi siap pakai dari module, termasuk file buatanmu sendiri',
  'p-str-method': 'mengolah teks: mengubah huruf besar-kecil, membuang spasi, dan mengganti kata',
  'p-str-split': 'memecah teks jadi daftar dan menggabungkan daftar jadi teks',
  'p-format': 'menampilkan angka dan teks dengan format rapi: ribuan, desimal, dan perataan kolom',
  'p-bulat': 'membulatkan angka dan membedakan pembulatan ke atas, ke bawah, dan ke genap',
  'p-bawaan': 'meringkas data dengan fungsi bawaan: jumlah, terbesar, terkecil, dan pengurutan',
  'p-proj-sapa': 'membuat program interaktif pertama yang bertanya lalu menanggapi jawabanmu',
  'p-proj-kalkulator': 'membuat kalkulator yang menerima angka dan operator dari pengguna',
  'p-proj-tebak': 'membuat game kecil dengan perulangan, angka acak, dan petunjuk',
  'p-proj-nilai': 'mengolah banyak angka sekaligus: rata-rata, tertinggi, terendah',
  'p-proj-todo': 'membuat program berbasis menu yang terus berjalan sampai kamu keluar',
  'w-struktur': 'menulis kerangka halaman dengan tag HTML',
  'w-teks': 'membuat judul, paragraf, teks tebal, dan teks miring',
  'w-daftar': 'membuat daftar bertitik dan bernomor',
  'w-link': 'menautkan ke halaman lain dan memasang gambar',
  'w-form': 'membuat kotak isian dan tombol',
  'w-div': 'mengelompokkan elemen dan memberinya nama lewat class dan id',
  'w-tabel': 'menyajikan data dalam bentuk tabel',
  'w-selector': 'memilih elemen mana yang ingin diubah tampilannya',
  'w-warna': 'mengatur warna teks dan latar',
  'w-font': 'mengatur ukuran, ketebalan, dan posisi teks',
  'w-padding': 'mengatur ruang di dalam kotak',
  'w-margin': 'mengatur jarak antar kotak dan menaruh kotak di tengah',
  'w-border': 'memberi garis tepi dan sudut yang membulat',
  'w-size': 'mengatur lebar dan tinggi elemen',
  'w-display': 'mengatur cara elemen menempati ruang',
  'w-flex': 'menyusun elemen sejajar dan menaruhnya tepat di tengah',
  'w-position': 'menumpuk elemen dan menempatkannya di posisi tertentu',
  'w-hover': 'membuat elemen bereaksi saat disentuh kursor',
  'w-log': 'mengintip nilai di Console untuk mengecek kodemu',
  'w-variabel': 'menyimpan nilai dan mengganti isinya',
  'w-tipe': 'membedakan teks, angka, dan boolean, lalu menghitung dengannya',
  'w-if': 'membuat program mengambil keputusan',
  'w-fungsi': 'membungkus kode agar bisa dipakai berulang',
  'w-array': 'menyimpan banyak nilai dalam satu daftar',
  'w-loop': 'mengulang pekerjaan tanpa menulis kode berkali-kali',
  'w-dom': 'mengambil dan mengubah elemen halaman lewat JavaScript',
  'w-event': 'membuat halaman bereaksi saat diklik',
  'w-semantik': 'memakai tag yang menjelaskan isi halaman, bukan cuma gayanya',
  'w-atribut': 'menambah informasi ke dalam tag, misalnya tujuan link atau jenis isian',
  'w-form-input': 'membuat form yang benar-benar bisa diisi dan dikirim',
  'w-button-submit': 'membuat tombol yang mengirim data form ke server',
  'w-audio-video': 'menyematkan audio dan video ke halaman',
  'w-unit': 'menulis ukuran yang pasti: px, %, em, rem, dan啥的',
  'w-specificity': 'tahu aturan CSS mana yang menang kalau ada beberapa gaya menumpuk',
  'w-css-variabel': 'menyimpan satu nilai lalu memakainya di banyak tempat',
  'w-overflow': 'mengontrol apa yang terjadi saat isi kotak melebihi ukurannya',
  'w-flex-lanjut': 'mengatur arah, pembungkus, dan besar-besaran item di dalam flexbox',
  'w-grid': 'menyusun elemen dalam baris dan kolom sekaligus',
  'w-responsive': 'membuat tampilan ikut menyesuaikan ukuran layar',
  'w-pseudo-class': 'menerapkan gaya saat elemen berada pada kondisi tertentu',
  'w-io': 'membuat program bertanya ke pengguna dan menampilkan jawabannya',
  'w-banding': 'membandingkan dua nilai dan mendapat jawaban true atau false',
  'w-logika': 'menggabungkan beberapa syarat sekaligus',
  'w-error': 'menangani error supaya programmu tidak langsung berhenti',
  'w-parameter': 'membuat fungsi yang menerima nilai berbeda-beda',
  'w-return': 'membuat fungsi yang mengembalikan nilai untuk dipakai lagi',
  'w-scope': 'tahu di mana sebuah variabel masih bisa dipakai',
  'w-array-lanjut': 'menambah, menghapus, dan mengubah isi array',
  'w-object': 'menyimpan data berpasangan di dalam satu objek',
  'w-dom-select': 'menemukan elemen halaman lewat selector',
  'w-dom-manipulasi': 'mengubah isi, gaya, dan atribut elemen halaman',
  'w-event-lanjut': 'menangani berbagai jenis event dan membaca detailnya',
};
