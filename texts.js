/*
 * HAPPY BIRTHDAY BUBUBB — EDIT TEKS DI SINI
 *
 * Ubah tulisan di dalam tanda kutip, lalu simpan (Ctrl+S)
 * dan refresh index.html di browser (Ctrl+R).
 * Jangan hapus tanda kutip, koma, atau nama properti.
 * Semua foto, video dan animasi tetap menggunakan aset aslinya.
 * Caption kosong "" berarti tidak ada caption.
 */

const texts = {
    // 01 — Sampul
    cover: {
        judulTab: "Happy Birthday Bububb ♡ Sweet 16",
        judul1: "Happy",
        judul2: "Birthday",
        nama: "Bububb",
        caption: "Sweet 16",
        tombol: "Buka kejutan",
        musik: "Musik"
    },

    // 02 — Scrapbook (4 bagian, berurutan seperti di website)
    scrapbook: [
        {
            judul: "Gembul Gumuss",
            ucapan: "XIXIXIII mau kasih kamu beberapa foto.",
            foto: [
                { id: 13, caption: "Senyum dulu", deskripsi: "Senyum menghadap kamera" },
                { id: 14, caption: "Eh, lirik siapa?", deskripsi: "Senyum sambil melirik" },
                { id: 9, caption: "Paling manis", deskripsi: "Senyum dengan stiker di tangan" },
                { id: 10, caption: "Bububb ♡", deskripsi: "Senyum dari samping" }
            ]
        },
        {
            judul: "Bulettt bulettt",
            ucapan: "Lucuu sekalii😋",
            foto: [
                { id: 2, caption: "", deskripsi: "Pasang muka serius sebentar" },
                { id: 1, caption: "Iseng banget", deskripsi: "Gaya jahil dengan filter" },
                { id: 3, caption: "", deskripsi: "Pipi dan filter lucu" },
                { id: 4, caption: "", deskripsi: "Selfie sambil cemberut" },
                { id: 5, caption: "Gemes!", deskripsi: "Pose dengan stiker kecil" }
            ]
        },
        {
            judul: "Bunga buat kamu",
            ucapan: "Bunganya cantik, tapi coba lihat siapa yang ada di sebelahnya.",
            foto: [
                { id: 8, caption: "Untuk Bububb", deskripsi: "Buket bunga lili merah muda" },
                { id: 6, caption: "Cantik…", deskripsi: "Senyum dengan kedua tangan di pipi" },
                { id: 7, caption: "…banget!", deskripsi: "Pose dua jari dengan kebaya putih" }
            ]
        },
        {
            judul: "Foto-foto di Blok M",
            ucapan: "Aku mau punya lebih banyak foto bareng kamu. Yang ngeblur juga nggak apa-apa.",
            foto: [
                { id: 11, caption: "Mwahh", deskripsi: "Bububb di depan kue cokelat" },
                { id: 12, caption: "♡", deskripsi: "Dua foto kita berdua dalam satu bingkai" }
            ]
        }
    ],

    // 03 — Kue ulang tahun
    kue: {
        judul1: "Satu harapan",
        judul2: "buat",
        nama: "Bububb",
        ucapan: "Pejamkan mata sebentar, ucapin satu harapan dalam hati, terus tiup lilinnya!",
        satuLilin: "Tinggal satu lilin lagi, Bububb!",
        tombol: "Tiup lilin",
        caption: "Sweet sixteen!",
        selesaiJudul1: "Semoga",
        selesaiJudul2: "terkabul!",
        selesaiUcapan: "Selamat 16 tahun, Bububb. Semoga satu per satu yang kamu impikan jadi nyata.",
        selesaiTombol: "Lihat video kita",
        ulang: "Nyalakan lagi"
    },

    // 04 — Video (sesuai urutan pemutaran)
    video: {
        judul1: "Video",
        judul2: "kita",
        klip: [
            { caption: "filter paling ngeselinn", nama: "Dua senyum lebar" }, // v3.mp4
            { caption: "ni melet", nama: "Dua muka jahil" },       // v1.mp4
            { caption: "Jajan bareng kamu", nama: "Jajan berdua" },           // v2.mp4
            { caption: "YEYEAYY.", nama: "Dua potret kita" }    // v4.mp4
        ],
        cobaLagi: "Ketuk putar untuk mencoba lagi.",
        gagal: "Video belum bisa diputar. Coba ketuk lagi."
    },

    // 05 — Amplop dan surat
    surat: {
        judul1: "Untuk",
        judul2: "Bububb",
        amplop: "Bububb",
        pengantar: "Ada beberapa hal yang mau aku bilang di hari ulang tahun kamu.",
        pengantarUlang: "Kalau kangen, kamu boleh buka surat ini lagi kapan aja.",
        tombolBuka: "Buka surat",
        tombolUlang: "Baca lagi",
        judul: "Happy Birthday Bububb",
        // Tambahkan atau hapus paragraf sesuai keinginan.
        isi: [
            "YEAYYY sekaranggg bocill udaaa 16 tahun semogaaa kamuuu tettep gumuss sepertiii inii terusss",
            "aku suka banget foto kamu di depan kue cokelat itu. Kalau sekarang aku ada di sebelahmu, aku mau nyanyiin lagu ulang tahun sambil main gitar buat kamuu",
            "di umur 16 ini, semoga kamu berani nyoba hal-hal yang dari dulu kamu pengin. Kalau berhasil, aku mau jadi yang paling heboh tepuk tangan. Kalau belum, kamu harus boleh cerita ke aku, bahkan kalau ceritanya cuma “hari ini capek banget”.",
            "semoga kamuu happy terus yaa di umur 16 tahun ini. aku sayang kamu, bububb. peluk jauh dulu, yaa!"
        ],
        pengirim: "love u moree sayanggg",
        tombolPeluk: "Peluk balik",
        setelahPeluk: "Peluk balik yang paling erat buat Bububb. Aku sayang kamu!",
        kembali: "Dari awal lagi"
    },

    // 06 — Navigasi dan nama halaman (termasuk label aksesibilitas)
    navigasi: {
        tab: ["Sampul", "Foto", "Kue", "Video", "Surat"],
        halaman: ["Happy Birthday Bububb", "Senyum kamu", "Muka favoritku", "Cantiknya Bububb", "Aku dan kamu", "Kue ulang tahun", "Video kita", "Surat buat Bububb"],
        labelAlbum: "Foto",
        kembaliSampul: "Kembali ke sampul",
        berikutnya: "Halaman selanjutnya",
        sebelumnya: "Halaman sebelumnya"
    },

    // 07 — Label kontrol dan pesan sistem (biasanya tidak perlu diubah)
    kontrol: {
        putarMusik: "Putar musik",
        matikanMusik: "Matikan musik",
        musikGagal: "Musik tidak didukung di browser ini",
        buku: "Buku ulang tahun Bububb",
        bagianBuku: "Bagian buku",
        balikHalaman: "Balik halaman",
        fotoKenangan: "Foto kenangan",
        tutupFoto: "Tutup foto",
        fotoSebelumnya: "Foto sebelumnya",
        fotoBerikutnya: "Foto selanjutnya",
        perbesarFoto: "Perbesar foto",
        tampilanPenuh: "Tampilan penuh",
        videoPenuh: "Video ukuran penuh",
        tutupPenuh: "Tutup tampilan penuh",
        suratUntuk: "Surat untuk Bububb",
        lipatSurat: "Lipat surat",
        labelLilin: "Padamkan lilin angka",
        tiupDua: "Tiup kedua lilin",
        kueAlt: "Kue merah muda dengan ceri dan lilin angka 16",
        nyalakanDua: "Nyalakan kembali kedua lilin",
        tiupMenyala: "Tiup lilin yang menyala",
        segel: "Buka segel hati",
        video: "Video",
        videoSebelumnya: "Video sebelumnya",
        videoBerikutnya: "Video berikutnya",
        videoKenangan: "Video kenangan",
        putarVideo: "Putar video",
        jedaVideo: "Jeda video",
        putar: "Putar",
        jeda: "Jeda",
        posisiVideo: "Posisi video",
        bisukan: "Bisukan video",
        bunyikan: "Bunyikan video"
    }
};
