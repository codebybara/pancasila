/* ==========================================================================
   Pancasila — Logika Interaktif Tema Emas Nusantara
   ========================================================================== */

(function () {
  "use strict";

  const KUTIPAN_TOKOH = [
    {
      teks: "“Pancasila adalah dasar yang di atasnya kita dirikan negara Indonesia Merdeka yang kekal dan abadi.”",
      sumber: "— Ir. Soekarno, Pidato 1 Juni 1945"
    },
    {
      teks: "“Persatuan Indonesia hanya dapat tumbuh bila kita saling menghormati dalam perbedaan yang kaya.”",
      sumber: "— Ringkasan Nilai Kebangsaan Nusantara"
    },
    {
      teks: "“Bhinneka Tunggal Ika, tan hana dharma mangrwa — berbeda-beda namun tetap satu jua.”",
      sumber: "— Mpu Tantular, Kitab Sutasoma"
    },
    {
      teks: "“Ing ngarsa sung tulada, ing madya mangun karsa, tut wuri handayani.”",
      sumber: "— Ki Hajar Dewantara"
    }
  ];

  const DATA_SILA = [
    {
      nomor: 1,
      judulPendek: "Ketuhanan",
      bunyi: "Ketuhanan Yang Maha Esa",
      lambang: "Bintang Emas",
      warnaLatar: "#151009",
      posisiPerisai: "Perisai kecil di bagian tengah",
      warnaInfo: "Latar hitam melambangkan keabadian dan warna alam; bintang emas bersudut lima melambangkan cahaya kerohanian bagi setiap manusia.",
      makna: "Bangsa Indonesia mengakui keberadaan Tuhan Yang Maha Esa dan menjunjung tinggi kehidupan beragama yang rukun. Negara melindungi kemerdekaan tiap warga untuk beribadah menurut agama dan kepercayaannya masing-masing tanpa paksaan.",
      nilaiPokok: [
        "Menghormati kebebasan beragama dan beribadah sesama warga negara.",
        "Menjaga kerukunan antarumat beragama serta tidak memaksakan keyakinan.",
        "Mensyukuri karunia Tuhan melalui perilaku jujur, rendah hati, dan saling menyayangi."
      ],
      penerapan: {
        rumah: [
          "Membiasakan doa bersama dan menjalankan ibadah sesuai keyakinan keluarga.",
          "Saling menghormati jadwal dan tata cara ibadah anggota keluarga.",
          "Bersikap jujur serta amanah saat diberi tanggung jawab di rumah."
        ],
        sekolah: [
          "Tidak mengganggu teman yang sedang beribadah atau memperingati hari besar keagamaan.",
          "Berteman tanpa membeda-bedakan latar belakang agama maupun kepercayaan.",
          "Mengerjakan ujian dengan jujur sebagai wujud tanggung jawab moral."
        ],
        masyarakat: [
          "Ikut menjaga ketenangan lingkungan saat berlangsung kegiatan keagamaan.",
          "Bekerja sama dalam kegiatan sosial kemasyarakatan lintas agama.",
          "Menghindari ucapan atau tindakan yang merendahkan keyakinan orang lain."
        ]
      },
      kataKunci: ["Toleransi", "Kebebasan Beribadah", "Kejujuran", "Kerukunan"],
      kartuDepan: "Apa arti perisai hitam dan bintang emas bersudut lima?",
      kartuBelakang: "Hitam melambangkan keabadian dan alam; bintang emas melambangkan cahaya petunjuk kerohanian bagi seluruh bangsa.",
      skenario: "Menjelang waktu istirahat, seorang temanmu bersiap menunaikan ibadah di ruang doa sekolah sementara kelompokmu ingin segera berlatih presentasi.",
      sikapTeladan: "Beri kesempatan dan ketenangan bagi temanmu untuk beribadah terlebih dahulu, lalu lanjutkan latihan bersama setelah ia kembali.",
      svgIkon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="translate(32 32)"><polygon points="0,0 0,-24 5.8,-7.9" fill="#fae6a2"/><polygon points="0,0 -5.8,-7.9 0,-24" fill="#b9861b"/><polygon points="0,0 22.8,-7.4 9.3,3" fill="#fae6a2"/><polygon points="0,0 5.8,-7.9 22.8,-7.4" fill="#c69322"/><polygon points="0,0 14.1,19.4 0,9.8" fill="#e5be58"/><polygon points="0,0 9.3,3 14.1,19.4" fill="#996c11"/><polygon points="0,0 -14.1,19.4 -9.3,3" fill="#f0d174"/><polygon points="0,0 0,9.8 -14.1,19.4" fill="#a27313"/><polygon points="0,0 -22.8,-7.4 -5.8,-7.9" fill="#fae6a2"/><polygon points="0,0 -9.3,3 -22.8,-7.4" fill="#b48018"/></g></svg>`
    },
    {
      nomor: 2,
      judulPendek: "Kemanusiaan",
      bunyi: "Kemanusiaan yang Adil dan Beradab",
      lambang: "Rantai Emas",
      warnaLatar: "#631915",
      posisiPerisai: "Kuadran kanan bawah (sudut pandang pengamat)",
      warnaInfo: "Latar merah tua melambangkan keberanian; rantai emas berbentuk persegi (laki-laki) dan lingkaran (perempuan) saling mengait menandakan hubungan manusia yang setara dan tak terputus.",
      makna: "Setiap manusia memiliki derajat, hak, dan martabat yang sama. Karena itu, kita diajak memperlakukan sesama dengan penuh kasih, sopan santun, keadilan, serta keberanian membela kebenaran.",
      nilaiPokok: [
        "Mengakui persamaan derajat, hak, dan kewajiban setiap manusia.",
        "Menghindari tindakan perundungan, diskriminasi, dan semena-mena.",
        "Menumbuhkan empati serta ringan tangan membantu sesama yang kesusahan."
      ],
      penerapan: {
        rumah: [
          "Berbicara sopan kepada orang tua dan menyayangi saudara.",
          "Membagi tugas rumah secara adil tanpa membebani satu pihak saja.",
          "Merawat anggota keluarga yang sedang sakit dengan sabar."
        ],
        sekolah: [
          "Menolak segala bentuk ejekan, perundungan, maupun pengucilan teman.",
          "Membantu teman yang kesulitan memahami pelajaran atau tertimpa musibah.",
          "Menghargai perbedaan latar belakang keluarga dan kemampuan tiap siswa."
        ],
        masyarakat: [
          "Menjenguk tetangga yang sakit dan membantu korban bencana alam.",
          "Bersikap santun terhadap pekerja layanan, lansia, dan penyandang disabilitas.",
          "Menghormati antrean serta hak pengguna jalan lain."
        ]
      },
      kataKunci: ["Kesetaraan", "Empati", "Anti-Perundungan", "Sopan Santun"],
      kartuDepan: "Mengapa rantai pada sila kedua memiliki bentuk persegi dan lingkaran?",
      kartuBelakang: "Persegi melambangkan laki-laki dan lingkaran melambangkan perempuan — seluruhnya 17 mata rantai yang saling menguatkan tanpa terputus.",
      skenario: "Di ruang obrolan kelas, ada beberapa siswa mulai menyebarkan lelucon yang menyudutkan seorang teman baru karena logat bicaranya berbeda.",
      sikapTeladan: "Jangan ikut menyebarkan lelucon tersebut. Ingatkan teman dengan bahasa tenang bahwa setiap orang berhak dihormati dan sambut teman baru dengan ramah.",
      svgIkon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="translate(32 32)"><rect x="-6.5" y="-24" width="13" height="13" rx="2" stroke="#e9c96c" stroke-width="3"/><rect x="-6.5" y="11" width="13" height="13" rx="2" stroke="#e9c96c" stroke-width="3"/><rect x="-24" y="-6.5" width="13" height="13" rx="2" stroke="#e9c96c" stroke-width="3"/><rect x="11" y="-6.5" width="13" height="13" rx="2" stroke="#e9c96c" stroke-width="3"/><circle cx="13" cy="-13" r="6.4" stroke="#c99829" stroke-width="3"/><circle cx="13" cy="13" r="6.4" stroke="#c99829" stroke-width="3"/><circle cx="-13" cy="13" r="6.4" stroke="#c99829" stroke-width="3"/><circle cx="-13" cy="-13" r="6.4" stroke="#c99829" stroke-width="3"/></g></svg>`
    },
    {
      nomor: 3,
      judulPendek: "Persatuan",
      bunyi: "Persatuan Indonesia",
      lambang: "Pohon Beringin",
      warnaLatar: "#f8f0da",
      posisiPerisai: "Kuadran kanan atas (sudut pandang pengamat)",
      warnaInfo: "Latar putih gading melambangkan kesucian; pohon beringin berakar kuat melambangkan tempat berteduh bersama, sementara sulurnya mencerminkan keragaman suku dan budaya yang bersatu.",
      makna: "Keberagaman Indonesia adalah kekayaan sekaligus kekuatan. Persatuan menuntut kita mendahulukan kepentingan bersama di atas kepentingan pribadi atau golongan serta bangga terhadap budaya dan produk dalam negeri.",
      nilaiPokok: [
        "Menempatkan persatuan dan kepentingan bangsa di atas kepentingan kelompok.",
        "Mencintai bahasa, budaya daerah, dan produk karya anak bangsa.",
        "Menjaga kerukunan serta menghindari provokasi yang memecah belah."
      ],
      penerapan: {
        rumah: [
          "Menjaga kekompakan keluarga dan menyelesaikan selisih paham secara damai.",
          "Mengenalkan dan melestarikan tradisi daerah maupun bahasa ibu.",
          "Mengutamakan penggunaan produk buatan dalam negeri dalam kebutuhan sehari-hari."
        ],
        sekolah: [
          "Mengikuti upacara bendera dengan khidmat sebagai bentuk rasa cinta tanah air.",
          "Bekerja sama dalam kelompok tanpa memilih-milih asal daerah atau suku.",
          "Menggunakan bahasa Indonesia yang baik saat berkomunikasi antar teman."
        ],
        masyarakat: [
          "Ikut serta dalam kerja bakti dan menjaga keamanan lingkungan bersama.",
          "Tidak menyebarkan kabar bohong atau ujaran yang memicu perpecahan.",
          "Menghargai kesenian, adat, dan kuliner dari berbagai daerah Indonesia."
        ]
      },
      kataKunci: ["Gotong Royong", "Cinta Tanah Air", "Bhinneka", "Kebersamaan"],
      kartuDepan: "Apa yang dilambangkan oleh akar gantung (sulur) pada pohon beringin?",
      kartuBelakang: "Keragaman suku, budaya, dan agama dari Sabang sampai Merauke yang tetap bernaung di bawah satu Negara Kesatuan Republik Indonesia.",
      skenario: "Kelompok tugasmu terdiri atas siswa dari berbagai daerah. Sebagian ingin menampilkan budaya asalnya masing-masing sehingga terjadi perdebatan kecil.",
      sikapTeladan: "Padukan keunikan tiap daerah menjadi satu karya kolaboratif yang menarik, sehingga semua anggota merasa dihargai dan bangga.",
      svgIkon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 7 C22 7 15 12 13 19 C7 20 3 27 7 34 C4 38 8 44 15 43 C21 45 43 45 49 43 C56 44 60 38 57 34 C61 27 57 20 51 19 C49 12 42 7 32 7 Z" fill="#17442a"/><path d="M32 11 C24 11 19 15 17 21 C12 22 9 28 13 34 C17 38 47 38 51 34 C55 28 52 22 47 21 C45 15 40 11 32 11 Z" fill="#246640"/><path d="M29 38 L28 55 L21 59 M35 38 L36 55 L43 59 M32 38 L32 58" stroke="#4b351f" stroke-width="3.8" stroke-linecap="round"/><path d="M18 42 C17 48 15 53 13 57 M23 42 C22 47 21 51 19 55 M41 42 C42 47 43 51 45 55 M46 42 C47 48 49 53 51 57" stroke="#624627" stroke-width="1.5" stroke-linecap="round"/></svg>`
    },
    {
      nomor: 4,
      judulPendek: "Kerakyatan",
      bunyi: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
      lambang: "Kepala Banteng",
      warnaLatar: "#631915",
      posisiPerisai: "Kuadran kiri atas (sudut pandang pengamat)",
      warnaInfo: "Latar merah tua melambangkan keberanian; banteng dikenal sebagai hewan sosial yang gemar berkumpul, melambangkan rakyat yang bermusyawarah untuk mengambil keputusan terbaik bersama.",
      makna: "Keputusan yang menyangkut hajat bersama hendaknya diambil melalui musyawarah untuk mufakat dengan kepala dingin dan akal sehat. Setiap pendapat patut didengar, dan hasil kesepakatan bersama wajib dijalankan dengan penuh tanggung jawab.",
      nilaiPokok: [
        "Mengutamakan musyawarah dalam mengambil keputusan bersama.",
        "Menghargai pendapat orang lain dan tidak memaksakan kehendak pribadi.",
        "Menerima serta melaksanakan hasil keputusan musyawarah dengan lapang dada."
      ],
      penerapan: {
        rumah: [
          "Berdiskusi bersama saat menentukan jadwal liburan atau aturan di rumah.",
          "Mendengarkan saran orang tua maupun adik-kakak sebelum memutuskan sesuatu.",
          "Menjalankan aturan keluarga yang telah disepakati bersama."
        ],
        sekolah: [
          "Memilih ketua kelas atau pengurus organisasi secara jujur dan demokratis.",
          "Menyampaikan usul dalam rapat kelas dengan bahasa yang santun.",
          "Tetap mendukung keputusan kelas meskipun usulan sendiri belum terpilih."
        ],
        masyarakat: [
          "Aktif hadir dalam rapat warga atau musyawarah desa/kelurahan.",
          "Menggunakan hak pilih secara bijak saat pemilihan umum.",
          "Mengkritik kebijakan secara membangun dan berlandaskan data."
        ]
      },
      kataKunci: ["Musyawarah", "Mufakat", "Demokrasi", "Menghargai Pendapat"],
      kartuDepan: "Mengapa kepala banteng dipilih sebagai lambang sila keempat?",
      kartuBelakang: "Banteng adalah hewan sosial yang suka berkumpul — selaras dengan budaya bangsa Indonesia yang gemar bermusyawarah untuk mufakat.",
      skenario: "Dalam rapat panitia kegiatan, idemu tidak mendapatkan suara terbanyak, padahal kamu sudah mempersiapkannya sejak lama.",
      sikapTeladan: "Hargai keputusan bersama dengan lapang dada, simpan rasa kecewa dengan dewasa, lalu tetap bantu menyukseskan rencana yang telah disepakati.",
      svgIkon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 25 C9 21 5 12 9 4 C10 12 16 16 25 19" fill="#17120c" stroke="#e5c465" stroke-width="1"/><path d="M46 25 C55 21 59 12 55 4 C54 12 48 16 39 19" fill="#17120c" stroke="#e5c465" stroke-width="1"/><path d="M17 28 L9 30 L14 36 Z" fill="#17120c" stroke="#d4a63a" stroke-width="0.8"/><path d="M47 28 L55 30 L50 36 Z" fill="#17120c" stroke="#d4a63a" stroke-width="0.8"/><path d="M19 20 C23 16 41 16 45 20 L48 32 L44 46 C41 53 36 57 32 57 C28 57 23 53 20 46 L16 32 Z" fill="#18130d" stroke="#d4a63a" stroke-width="1"/><path d="M21 31 L27 33 L24.5 35 Z" fill="#f3e6c8"/><path d="M43 31 L37 33 L39.5 35 Z" fill="#f3e6c8"/><path d="M22 45 C22 40 42 40 42 45 C42 52 37 55 32 55 C27 55 22 52 22 45 Z" fill="#efe3c6"/><ellipse cx="28" cy="47.5" rx="2" ry="2.5" transform="rotate(-14 28 47.5)" fill="#18130d"/><ellipse cx="36" cy="47.5" rx="2" ry="2.5" transform="rotate(14 36 47.5)" fill="#18130d"/></svg>`
    },
    {
      nomor: 5,
      judulPendek: "Keadilan Sosial",
      bunyi: "Keadilan Sosial bagi Seluruh Rakyat Indonesia",
      lambang: "Padi dan Kapas",
      warnaLatar: "#f8f0da",
      posisiPerisai: "Kuadran kiri bawah (sudut pandang pengamat)",
      warnaInfo: "Latar putih gading melambangkan kesucian; padi (pangan) dan kapas (sandang) adalah kebutuhan dasar manusia yang melambangkan kesejahteraan serta keadilan yang merata bagi seluruh rakyat.",
      makna: "Setiap warga negara berhak memperoleh kesempatan hidup yang layak, adil, dan bermartabat. Keadilan sosial dibangun lewat kerja keras, sikap hemat, kepedulian berbagi, serta penghormatan terhadap hak milik dan hasil karya orang lain.",
      nilaiPokok: [
        "Menyeimbangkan antara pelaksanaan kewajiban dan penuntutan hak.",
        "Menjauhi gaya hidup boros serta rajin menabung dan bekerja keras.",
        "Menghargai hasil karya orang lain dan berbagi kepada yang membutuhkan."
      ],
      penerapan: {
        rumah: [
          "Membiasakan hidup hemat, menabung, serta tidak membuang makanan.",
          "Menjaga kebersihan dan fasilitas rumah agar nyaman bagi semua anggota.",
          "Berbagi rezeki atau barang layak pakai kepada yang membutuhkan."
        ],
        sekolah: [
          "Menghargai karya teman tanpa menjiplak atau merusaknya.",
          "Menjalankan piket kelas secara bergilir tanpa pilih kasih.",
          "Menggunakan fasilitas sekolah seperti buku dan alat praktik secara bertanggung jawab."
        ],
        masyarakat: [
          "Membayar iuran warga tepat waktu demi kenyamanan bersama.",
          "Menjaga fasilitas umum seperti taman, trotoar, dan transportasi publik.",
          "Mendukung usaha kecil di sekitar agar ekonomi warga tumbuh bersama."
        ]
      },
      kataKunci: ["Kesejahteraan", "Hak & Kewajiban", "Hemat", "Keadilan"],
      kartuDepan: "Dua kebutuhan dasar apa yang dilambangkan oleh padi dan kapas?",
      kartuBelakang: "Padi melambangkan pangan dan kapas melambangkan sandang — fondasi utama kemakmuran serta keadilan bagi seluruh rakyat Indonesia.",
      skenario: "Kamu melihat teman membuang sisa makanan yang masih layak dan membiarkan keran air di toilet umum tetap mengalir deras.",
      sikapTeladan: "Tutup keran air dengan sigap dan biasakan diri mengambil makanan secukupnya — sikap hemat kecil adalah awal keadilan bagi sesama.",
      svgIkon: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 54 C13 43 9 22 22 8" stroke="#9e7114" stroke-width="2.2" stroke-linecap="round"/><path d="M18 12 Q10 11 10 17 Q16 17 18 12 Z" fill="#d4a63a"/><path d="M18 22 Q10 22 10 29 Q17 28 18 22 Z" fill="#d4a63a"/><path d="M19 32 Q12 33 13 40 Q19 38 19 32 Z" fill="#d4a63a"/><path d="M23 42 Q16 45 18 50 Q24 47 23 42 Z" fill="#e5c465"/><path d="M32 54 C51 43 55 22 42 8" stroke="#1e5635" stroke-width="2.2" stroke-linecap="round"/><g transform="translate(44 16)"><path d="M-4 2 Q0 6 4 2" fill="#1e5635"/><circle cx="-2.4" cy="-1" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/><circle cx="2.4" cy="-1" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/><circle cx="0" cy="-3.2" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/></g><g transform="translate(49 28)"><path d="M-4 2 Q0 6 4 2" fill="#1e5635"/><circle cx="-2.4" cy="-1" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/><circle cx="2.4" cy="-1" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/><circle cx="0" cy="-3.2" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/></g><g transform="translate(47 41)"><path d="M-4 2 Q0 6 4 2" fill="#1e5635"/><circle cx="-2.4" cy="-1" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/><circle cx="2.4" cy="-1" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/><circle cx="0" cy="-3.2" r="2.8" fill="#fffdf7" stroke="#2c6e44" stroke-width="0.9"/></g><path d="M26 52 H38 L40 58 L32 55 L24 58 Z" fill="#c99829"/></svg>`
    }
  ];

  const LINIMASA_SEJARAH = [
    {
      tanggal: "29 Mei – 1 Juni 1945",
      judul: "Sidang Pertama BPUPKI",
      detail: "Mohammad Yamin (29 Mei), Soepomo (31 Mei), dan Ir. Soekarno (1 Juni) menyampaikan gagasan dasar negara Indonesia merdeka. Pada 1 Juni 1945, Soekarno memperkenalkan istilah “Pancasila” dari bahasa Sanskerta yang bermakna lima dasar."
    },
    {
      tanggal: "22 Juni 1945",
      judul: "Piagam Jakarta oleh Panitia Sembilan",
      detail: "Panitia Sembilan yang diketuai Ir. Soekarno dengan wakil Drs. Mohammad Hatta merumuskan rancangan pembukaan hukum dasar yang menyatukan berbagai pandangan bangsa menjadi kesepakatan awal bersama."
    },
    {
      tanggal: "18 Agustus 1945",
      judul: "Pengesahan UUD 1945 oleh PPKI",
      detail: "Sehari setelah Proklamasi Kemerdekaan, PPKI mengesahkan Undang-Undang Dasar 1945 beserta rumusan resmi Pancasila yang tercantum dalam alinea keempat Pembukaan."
    },
    {
      tanggal: "1 Juni & 1 Oktober",
      judul: "Hari Peringatan Kebangsaan",
      detail: "Setiap tanggal 1 Juni diperingati sebagai Hari Lahir Pancasila (Keppres No. 24 Tahun 2016), sedangkan tanggal 1 Oktober diperingati sebagai Hari Kesaktian Pancasila."
    }
  ];

  const BANK_SOAL = [
    {
      topik: "Sejarah",
      soal: "Siapakah tokoh yang pertama kali memperkenalkan istilah \"Pancasila\" dalam pidatonya pada sidang BPUPKI tanggal 1 Juni 1945?",
      pilihan: ["Mohammad Yamin", "Soepomo", "Ir. Soekarno", "Drs. Mohammad Hatta"],
      benar: 2,
      bahas: "Ir. Soekarno menyampaikan pidato pada 1 Juni 1945 dan mengusulkan nama Pancasila atas saran seorang ahli bahasa."
    },
    {
      topik: "Sejarah",
      soal: "Pada tanggal berapakah rumusan resmi Pancasila dalam Pembukaan UUD 1945 disahkan oleh PPKI?",
      pilihan: ["1 Juni 1945", "22 Juni 1945", "17 Agustus 1945", "18 Agustus 1945"],
      benar: 3,
      bahas: "Sehari setelah Proklamasi Kemerdekaan, yakni 18 Agustus 1945, PPKI mengesahkan UUD 1945 beserta Pancasila di alinea keempat Pembukaan."
    },
    {
      topik: "Sejarah",
      soal: "Kata \"Pancasila\" berasal dari bahasa Sanskerta yang terdiri atas kata panca dan sila. Apa arti kedua kata tersebut?",
      pilihan: ["Lima dan dasar", "Tujuh dan aturan", "Satu dan tujuan", "Lima dan senjata"],
      benar: 0,
      bahas: "Dalam bahasa Sanskerta, panca berarti lima dan sila berarti prinsip, asas, atau dasar."
    },
    {
      topik: "Sejarah",
      soal: "Rancangan dasar negara yang dirumuskan oleh Panitia Sembilan pada tanggal 22 Juni 1945 dikenal dengan sebutan...",
      pilihan: ["Sumpah Pemuda", "Piagam Jakarta", "Dekrit Presiden", "Proklamasi Kemerdekaan"],
      benar: 1,
      bahas: "Panitia Sembilan menghasilkan Piagam Jakarta (Jakarta Charter) pada 22 Juni 1945 sebagai kesepakatan awal perumusan Pembukaan hukum dasar."
    },
    {
      topik: "Lambang Garuda",
      soal: "Berapakah jumlah helai bulu pada masing-masing sayap Garuda Pancasila yang melambangkan tanggal kemerdekaan Indonesia?",
      pilihan: ["8 helai", "17 helai", "19 helai", "45 helai"],
      benar: 1,
      bahas: "Masing-masing sayap berjumlah 17 helai (tanggal 17), ekor 8 helai (bulan Agustus), pangkal ekor 19 helai, dan leher 45 helai (tahun 1945)."
    },
    {
      topik: "Lambang Garuda",
      soal: "Semboyan \"Bhinneka Tunggal Ika\" yang dicengkeram Garuda Pancasila diambil dari kitab...",
      pilihan: ["Negarakertagama", "Sutasoma", "Arjunawiwaha", "Pararaton"],
      benar: 1,
      bahas: "Semboyan Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit."
    },
    {
      topik: "Lambang Garuda",
      soal: "Apa makna dua bentuk mata rantai yang berbeda — persegi dan lingkaran — pada lambang sila kedua?",
      pilihan: [
        "Kaya dan sederhana yang saling menolong",
        "Kota dan desa yang saling terhubung",
        "Laki-laki dan perempuan yang saling menguatkan",
        "Pemerintah dan rakyat dalam hukum"
      ],
      benar: 2,
      bahas: "Mata rantai berbentuk persegi melambangkan laki-laki dan lingkaran melambangkan perempuan, seluruhnya 17 mata rantai yang menyatu."
    },
    {
      topik: "Lambang Garuda",
      soal: "Berapakah jumlah helai bulu pada leher Garuda Pancasila yang melambangkan dua digit terakhir tahun kemerdekaan?",
      pilihan: ["8 helai", "17 helai", "19 helai", "45 helai"],
      benar: 3,
      bahas: "Bulu di leher berjumlah 45 helai, sedangkan di pangkal ekor berjumlah 19 helai — membentuk angka tahun 1945."
    },
    {
      topik: "Sila ke-1",
      soal: "Dika tetap berbicara pelan dan menghormati temannya yang sedang beribadah di ruang doa sekolah. Sikap Dika mencerminkan pengamalan sila...",
      pilihan: ["Pertama", "Kedua", "Keempat", "Kelima"],
      benar: 0,
      bahas: "Menghormati kebebasan beribadah dan menjaga kekhusyukan umat agama lain merupakan wujud nyata sila Ketuhanan Yang Maha Esa."
    },
    {
      topik: "Sila ke-1",
      soal: "Warna dasar hitam pada perisai kecil di balik bintang emas sila pertama melambangkan...",
      pilihan: ["Keberanian dan semangat", "Kesucian niat", "Keabadian dan warna alam", "Kemakmuran rakyat"],
      benar: 2,
      bahas: "Warna hitam melambangkan keabadian sekaligus warna alam yang menjadi berkah dari Tuhan bagi seluruh makhluk."
    },
    {
      topik: "Sila ke-2",
      soal: "Melihat seorang teman diejek terus-menerus karena perbedaan fisik, sikap yang paling tepat sesuai sila kedua adalah...",
      pilihan: [
        "Ikut menertawakan agar tidak dijauhi kelompok",
        "Mendiamkannya karena bukan urusan pribadi",
        "Membela dengan santun dan melaporkannya kepada guru",
        "Menyuruh teman itu berpindah kelas sendiri"
      ],
      benar: 2,
      bahas: "Sila Kemanusiaan yang adil dan beradab menuntut kita menghormati martabat sesama dan berani menolak perundungan."
    },
    {
      topik: "Sila ke-2",
      soal: "Jumlah keseluruhan mata rantai emas yang saling menyambung pada lambang sila kedua adalah...",
      pilihan: ["8 mata rantai", "12 mata rantai", "17 mata rantai", "19 mata rantai"],
      benar: 2,
      bahas: "Rantai emas pada perisai Garuda terdiri atas 17 mata rantai yang tak terputus sebagai lambang persatuan kemanusiaan."
    },
    {
      topik: "Sila ke-3",
      soal: "Akar gantung (sulur) yang tumbuh menjulur pada pohon beringin lambang sila ketiga menggambarkan...",
      pilihan: [
        "Batas wilayah laut Indonesia",
        "Keragaman suku, budaya, dan agama di bawah satu bangsa",
        "Sumber daya pertanian di pedesaan",
        "Pembagian kekuasaan lembaga negara"
      ],
      benar: 1,
      bahas: "Sulur pohon beringin mencerminkan banyak suku dan budaya yang berbeda, namun tetap berinduk pada satu batang persatuan Indonesia."
    },
    {
      topik: "Sila ke-3",
      soal: "Manakah contoh tindakan sederhana yang secara langsung memperkuat sila Persatuan Indonesia di lingkungan sekolah?",
      pilihan: [
        "Hanya mau satu kelompok dengan teman sedaerah",
        "Membeli barang impor meski barang lokal tersedia",
        "Bekerja sama dalam kerja bakti kelas tanpa membeda-bedakan suku",
        "Menyebarluaskan rumor agar suasana kelas ramai"
      ],
      benar: 2,
      bahas: "Gotong royong tanpa memandang asal suku atau golongan adalah bentuk konkret pengamalan sila ketiga."
    },
    {
      topik: "Sila ke-3",
      soal: "Tanggal 1 Oktober setiap tahun diperingati bangsa Indonesia sebagai...",
      pilihan: ["Hari Sumpah Pemuda", "Hari Lahir Pancasila", "Hari Kesaktian Pancasila", "Hari Pahlawan"],
      benar: 2,
      bahas: "Hari Lahir Pancasila diperingati setiap 1 Juni, sedangkan 1 Oktober diperingati sebagai Hari Kesaktian Pancasila."
    },
    {
      topik: "Sila ke-4",
      soal: "Saat musyawarah kelas berlangsung, usulanmu ternyata tidak terpilih sebagai keputusan bersama. Sikap yang sesuai dengan sila keempat adalah...",
      pilihan: [
        "Menolak ikut kegiatan sebagai bentuk protes",
        "Menerima keputusan dengan lapang dada dan ikut melaksanakannya",
        "Mencari cara agar keputusan rapat dibatalkan diam-diam",
        "Tidak lagi mau berbicara dengan ketua kelas"
      ],
      benar: 1,
      bahas: "Inti sila keempat adalah musyawarah dengan hikmat kebijaksanaan serta kesediaan melaksanakan keputusan bersama secara bertanggung jawab."
    },
    {
      topik: "Sila ke-4",
      soal: "Mengapa kepala banteng dipilih sebagai lambang sila keempat Pancasila?",
      pilihan: [
        "Karena banteng mampu hidup sendiri di hutan",
        "Karena banteng adalah hewan sosial yang suka berkumpul",
        "Karena banteng mudah dijinakkan untuk pertanian",
        "Karena banteng hanya ditemukan di pulau Jawa"
      ],
      benar: 1,
      bahas: "Banteng dikenal sebagai hewan sosial yang suka berkumpul, melambangkan manusia Indonesia yang gemar bermusyawarah saat mengambil keputusan."
    },
    {
      topik: "Sila ke-5",
      soal: "Padi dan kapas pada lambang sila kelima merupakan simbol dari dua kebutuhan dasar manusia, yaitu...",
      pilihan: ["Pendidikan dan kesehatan", "Pangan dan sandang", "Keamanan dan hiburan", "Transportasi dan komunikasi"],
      benar: 1,
      bahas: "Padi melambangkan pangan dan kapas melambangkan sandang sebagai syarat pokok tercapainya kemakmuran serta keadilan sosial."
    },
    {
      topik: "Sila ke-5",
      soal: "Contoh pengamalan sila Keadilan Sosial bagi Seluruh Rakyat Indonesia yang paling dekat dengan kehidupan sehari-hari adalah...",
      pilihan: [
        "Menjiplak karya teman demi nilai tinggi",
        "Menghabiskan uang jajan untuk pamer di media sosial",
        "Menjalankan piket kelas secara adil dan menjaga fasilitas bersama",
        "Membiarkan lampu dan air terus menyala saat tidak dipakai"
      ],
      benar: 2,
      bahas: "Menjalankan kewajiban bersama dengan adil, hidup hemat, serta merawat fasilitas umum mencerminkan nilai keadilan sosial."
    },
    {
      topik: "Sila ke-5",
      soal: "Menghargai karya tulisan, gambar, atau proyek buatan teman tanpa menjiplaknya merupakan wujud dari sila...",
      pilihan: ["Kedua", "Ketiga", "Keempat", "Kelima"],
      benar: 3,
      bahas: "Menghormati hak milik dan hasil karya orang lain merupakan salah satu butir pengamalan sila Keadilan Sosial bagi Seluruh Rakyat Indonesia."
    }
  ];

  // Penyimpanan lokal aman
  const KUNCI_SIMPAN = "pancasila_emas_v3";
  function muatState() {
    try {
      const mentah = localStorage.getItem(KUNCI_SIMPAN);
      if (!mentah) return { dibaca: [], skorTertinggi: null, terakhir: null };
      const data = JSON.parse(mentah);
      return {
        dibaca: Array.isArray(data.dibaca) ? data.dibaca : [],
        skorTertinggi: typeof data.skorTertinggi === "number" ? data.skorTertinggi : null,
        terakhir: typeof data.terakhir === "number" ? data.terakhir : null
      };
    } catch (e) {
      return { dibaca: [], skorTertinggi: null, terakhir: null };
    }
  }

  function simpanState() {
    try {
      localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(state));
    } catch (e) {
      // Abaikan jika penyimpanan lokal dibatasi
    }
  }

  // Nada lembut bergaya pentatonis gamelan memakai Web Audio API
  let konteksAudio = null;
  function bunyikanNada(jenis) {
    if (!cekSuara.checked) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!konteksAudio) konteksAudio = new Ctx();
      if (konteksAudio.state === "suspended") konteksAudio.resume();

      const sekarang = konteksAudio.currentTime;
      const mainkan = (frek, mulai, durasi, vol) => {
        const osc = konteksAudio.createOscillator();
        const gain = konteksAudio.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(frek, mulai);
        gain.gain.setValueAtTime(0.0001, mulai);
        gain.gain.exponentialRampToValueAtTime(vol, mulai + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, mulai + durasi);
        osc.connect(gain);
        gain.connect(konteksAudio.destination);
        osc.start(mulai);
        osc.stop(mulai + durasi + 0.02);
      };

      if (jenis === "benar") {
        mainkan(523.25, sekarang, 0.28, 0.06);
        mainkan(659.25, sekarang + 0.09, 0.36, 0.06);
      } else if (jenis === "salah") {
        mainkan(293.66, sekarang, 0.24, 0.05);
        mainkan(246.94, sekarang + 0.11, 0.32, 0.045);
      } else if (jenis === "menang") {
        [392.0, 440.0, 523.25, 659.25, 783.99].forEach((f, i) => {
          mainkan(f, sekarang + i * 0.09, 0.55, 0.055);
        });
      }
    } catch (e) {
      // Abaikan bila audio tidak tersedia
    }
  }

  // State aplikasi
  const state = muatState();
  let silaAktif = 1;
  let lingkunganAktif = "rumah";
  let eraAktif = 0;
  let paketDipilih = "ringkas";
  let indeksKutipan = 0;
  let timerInterval = null;
  let sisaDetik = 20;
  const BATAS_DETIK = 20;

  let sesiKuis = {
    soal: [],
    indeks: 0,
    skor: 0,
    streak: 0,
    streakTertinggi: 0,
    sudahJawab: false,
    pakaiWaktu: false,
    nilaiAkhir: 0,
    riwayat: []
  };

  // Elemen DOM
  const btnPelajaran = document.getElementById("btnPelajaran");
  const btnKuis = document.getElementById("btnKuis");
  const alatPelajaran = document.getElementById("alatPelajaran");
  const alatKuis = document.getElementById("alatKuis");
  const infoPerisai = document.getElementById("infoPerisai");
  const teksKutipan = document.getElementById("teksKutipan");
  const sumberKutipan = document.getElementById("sumberKutipan");
  const daftarSilaEl = document.getElementById("daftarSila");
  const kartuMateriEl = document.getElementById("kartuMateri");
  const teksProgresEl = document.getElementById("teksProgres");
  const medaliProgresEl = document.getElementById("medaliProgres");
  const isiProgresEl = document.getElementById("isiProgres");
  const linimasaEl = document.getElementById("linimasaInteraktif");

  const layarMulaiKuis = document.getElementById("layarMulaiKuis");
  const layarSoalKuis = document.getElementById("layarSoalKuis");
  const layarHasilKuis = document.getElementById("layarHasilKuis");
  const cekWaktu = document.getElementById("cekWaktu");
  const cekSuara = document.getElementById("cekSuara");
  const infoRekorEl = document.getElementById("infoRekor");
  const btnMulaiSesiKuis = document.getElementById("btnMulaiSesiKuis");
  const posisiSoalEl = document.getElementById("posisiSoal");
  const tagTopikEl = document.getElementById("tagTopik");
  const lencanaStreakEl = document.getElementById("lencanaStreak");
  const angkaTimerEl = document.getElementById("angkaTimer");
  const jalurTimerEl = document.getElementById("jalurTimer");
  const isiTimerEl = document.getElementById("isiTimer");
  const skorSementaraEl = document.getElementById("skorSementara");
  const progresKuisEl = document.getElementById("progresKuis");
  const teksSoalEl = document.getElementById("teksSoal");
  const daftarPilihanEl = document.getElementById("daftarPilihan");
  const kotakPembahasanEl = document.getElementById("kotakPembahasan");
  const statusPembahasanEl = document.getElementById("statusPembahasan");
  const isiPembahasanEl = document.getElementById("isiPembahasan");
  const btnSoalBerikut = document.getElementById("btnSoalBerikut");
  const inputNamaPeserta = document.getElementById("inputNamaPeserta");
  const btnBuatPiagam = document.getElementById("btnBuatPiagam");
  const kanvasPiagam = document.getElementById("kanvasPiagam");

  // Rotasi kutipan tokoh bangsa
  setInterval(() => {
    const kotak = teksKutipan.parentElement;
    kotak.classList.add("transisi");
    setTimeout(() => {
      indeksKutipan = (indeksKutipan + 1) % KUTIPAN_TOKOH.length;
      teksKutipan.textContent = KUTIPAN_TOKOH[indeksKutipan].teks;
      sumberKutipan.textContent = KUTIPAN_TOKOH[indeksKutipan].sumber;
      kotak.classList.remove("transisi");
    }, 350);
  }, 6500);

  // Perpindahan 2 alat utama
  function pindahAlat(tujuan, gulir) {
    const keKuis = tujuan === "kuis";
    alatPelajaran.classList.toggle("aktif", !keKuis);
    alatKuis.classList.toggle("aktif", keKuis);

    btnPelajaran.classList.toggle("tidak-aktif", keKuis);
    btnPelajaran.setAttribute("aria-pressed", String(!keKuis));

    btnKuis.classList.toggle("aktif", keKuis);
    btnKuis.setAttribute("aria-pressed", String(keKuis));

    if (!keKuis) hentikanTimer();
    if (keKuis) tampilkanRekor();

    if (gulir) {
      const target = keKuis ? alatKuis : alatPelajaran;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  btnPelajaran.addEventListener("click", () => pindahAlat("pelajaran", true));
  btnKuis.addEventListener("click", () => pindahAlat("kuis", true));

  // Interaksi hover & klik medali perisai
  document.querySelectorAll(".kuadran-klik").forEach((el) => {
    const teksDefault = "Arahkan kursor atau klik tiap lambang sila";
    el.addEventListener("mouseenter", () => {
      infoPerisai.textContent = el.getAttribute("data-info");
      infoPerisai.style.color = "#6d1013";
    });
    el.addEventListener("mouseleave", () => {
      infoPerisai.textContent = teksDefault;
      infoPerisai.style.color = "";
    });
    const buka = () => {
      const nomor = Number(el.getAttribute("data-sila"));
      if (nomor >= 1 && nomor <= 5) {
        silaAktif = nomor;
        pindahAlat("pelajaran", true);
        renderPelajaran();
      }
    };
    el.addEventListener("click", buka);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        buka();
      }
    });
  });

  // ========================================================================
  // Alat 1: Ruang Pelajaran Pancasila
  // ========================================================================

  function perbaruiProgres() {
    const jumlah = state.dibaca.length;
    teksProgresEl.textContent = `${jumlah} / 5 sila`;
    isiProgresEl.style.width = `${(jumlah / 5) * 100}%`;
    medaliProgresEl.innerHTML = [1, 2, 3, 4, 5].map((n) =>
      `<span class="titik-sila ${state.dibaca.includes(n) ? "aktif" : ""}" title="Sila ke-${n}"></span>`
    ).join("");
  }

  function renderDaftarSila() {
    daftarSilaEl.innerHTML = DATA_SILA.map((s) => {
      const dipilih = s.nomor === silaAktif;
      const selesai = state.dibaca.includes(s.nomor);
      return `
        <button type="button" role="tab" aria-selected="${dipilih}" class="kartu-sila-pilih ${dipilih ? "dipilih" : ""} ${selesai ? "sudah-dibaca" : ""}" data-sila="${s.nomor}">
          <div class="kepala-sila-pilih">
            <span class="nomor-sila-bulat">${s.nomor}</span>
            <span class="tanda-selesai">✓ Paham</span>
          </div>
          <div class="ikon-mini" style="background:${s.warnaLatar}">
            ${s.svgIkon}
          </div>
          <div>
            <div class="nama-sila-pilih">${s.judulPendek}</div>
            <div class="lambang-sila-pilih">${s.lambang}</div>
          </div>
        </button>
      `;
    }).join("");

    daftarSilaEl.querySelectorAll(".kartu-sila-pilih").forEach((btn) => {
      btn.addEventListener("click", () => {
        silaAktif = Number(btn.getAttribute("data-sila"));
        renderPelajaran();
      });
    });
  }

  function renderMateriSila() {
    const s = DATA_SILA.find((item) => item.nomor === silaAktif);
    const sudah = state.dibaca.includes(s.nomor);
    const daftarContoh = s.penerapan[lingkunganAktif];

    kartuMateriEl.innerHTML = `
      <div class="materi-kepala">
        <div class="medali-besar" style="background:${s.warnaLatar}">
          ${s.svgIkon}
        </div>
        <div>
          <div class="sila-kecil">Sila ke-${s.nomor} · ${s.posisiPerisai}</div>
          <h3 class="bunyi-sila">${s.bunyi}</h3>
          <p class="info-lambang">Lambang: <strong>${s.lambang}</strong></p>
        </div>
        <button type="button" id="btnTandaiPaham" class="tombol-tandai ${sudah ? "sudah" : ""}">
          <span>${sudah ? "✓ Sudah Dipahami" : "Tandai Sudah Paham"}</span>
        </button>
      </div>

      <div class="materi-badan">
        <div>
          <h4 class="blok-judul">Makna &amp; Nilai Utama</h4>
          <p class="teks-makna">${s.makna}</p>

          <div class="kotak-filosofi">
            <strong>Filosofi Lambang &amp; Warna</strong>
            <p>${s.warnaInfo}</p>
          </div>

          <h4 class="blok-judul">Sikap yang Diharapkan</h4>
          <ul class="daftar-nilai">
            ${s.nilaiPokok.map((n) => `<li>${n}</li>`).join("")}
          </ul>
        </div>

        <div>
          <h4 class="blok-judul">Contoh Pengamalan Sehari-hari</h4>
          <div class="tab-lingkungan" role="tablist" aria-label="Pilih lingkungan penerapan">
            <button type="button" class="tab-btn ${lingkunganAktif === "rumah" ? "aktif" : ""}" data-ling="rumah">Di Rumah</button>
            <button type="button" class="tab-btn ${lingkunganAktif === "sekolah" ? "aktif" : ""}" data-ling="sekolah">Di Sekolah</button>
            <button type="button" class="tab-btn ${lingkunganAktif === "masyarakat" ? "aktif" : ""}" data-ling="masyarakat">Di Masyarakat</button>
          </div>

          <div class="daftar-contoh">
            ${daftarContoh.map((c, idx) => `
              <div class="item-contoh">
                <span class="angka-contoh">${idx + 1}</span>
                <p>${c}</p>
              </div>
            `).join("")}
          </div>

          <div style="font-size:0.78rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--tinta-redup);">Kata Kunci Nilai</div>
          <div class="kata-kunci-wrap">
            ${s.kataKunci.map((k) => `<span class="label-kunci">${k}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="zona-ekstra-sila">
        <div class="wadah-balik">
          <div id="kartuBalik" class="kartu-balik" role="button" tabindex="0" aria-label="Klik untuk membalik kartu hafalan cepat">
            <div class="sisi-kartu sisi-depan">
              <span class="label-kartu-balik">Kartu Hafalan · Sila ke-${s.nomor}</span>
              <div class="isi-kartu-balik">${s.kartuDepan}</div>
              <span class="petunjuk-balik">Klik kartu untuk melihat jawaban ↻</span>
            </div>
            <div class="sisi-kartu sisi-belakang">
              <span class="label-kartu-balik">Jawaban Ringkas</span>
              <div class="isi-kartu-balik">${s.kartuBelakang}</div>
              <span class="petunjuk-balik">Klik lagi untuk kembali</span>
            </div>
          </div>
        </div>

        <div class="kotak-refleksi">
          <span class="label-refleksi">Studi Kasus Ringan</span>
          <p class="skenario-teks">${s.skenario}</p>
          <button type="button" id="btnRefleksi" class="tombol-refleksi">Lihat Sikap Teladan</button>
          <p id="jawabanRefleksi" class="jawaban-refleksi">${s.sikapTeladan}</p>
        </div>
      </div>

      <div class="materi-kaki">
        <button type="button" id="btnPrevSila" class="nav-sila-btn" ${s.nomor === 1 ? "disabled" : ""}>← Sila Sebelumnya</button>
        <span style="font-size:0.85rem;color:var(--tinta-redup);font-variant-numeric:tabular-nums;">Sila ${s.nomor} dari 5</span>
        <button type="button" id="btnNextSila" class="nav-sila-btn" ${s.nomor === 5 ? "disabled" : ""}>Sila Berikutnya →</button>
      </div>
    `;

    document.getElementById("btnTandaiPaham").addEventListener("click", () => {
      if (state.dibaca.includes(s.nomor)) {
        state.dibaca = state.dibaca.filter((n) => n !== s.nomor);
      } else {
        state.dibaca.push(s.nomor);
        state.dibaca.sort((a, b) => a - b);
        bunyikanNada("benar");
      }
      simpanState();
      renderPelajaran();
    });

    kartuMateriEl.querySelectorAll(".tab-btn").forEach((tab) => {
      tab.addEventListener("click", () => {
        lingkunganAktif = tab.getAttribute("data-ling");
        renderMateriSila();
      });
    });

    const kartuBalik = document.getElementById("kartuBalik");
    const balik = () => kartuBalik.classList.toggle("terbalik");
    kartuBalik.addEventListener("click", balik);
    kartuBalik.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        balik();
      }
    });

    const btnRefleksi = document.getElementById("btnRefleksi");
    const jawabanRefleksi = document.getElementById("jawabanRefleksi");
    btnRefleksi.addEventListener("click", () => {
      const tampil = jawabanRefleksi.classList.toggle("tampil");
      btnRefleksi.textContent = tampil ? "Tutup Penjelasan" : "Lihat Sikap Teladan";
    });

    const prevBtn = document.getElementById("btnPrevSila");
    const nextBtn = document.getElementById("btnNextSila");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (silaAktif > 1) {
          silaAktif -= 1;
          renderPelajaran();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (silaAktif < 5) {
          silaAktif += 1;
          renderPelajaran();
        }
      });
    }
  }

  function renderLinimasa() {
    linimasaEl.innerHTML = LINIMASA_SEJARAH.map((item, idx) => `
      <button type="button" class="jejak-btn ${idx === eraAktif ? "terbuka" : ""}" data-era="${idx}" aria-expanded="${idx === eraAktif}">
        <div class="tanggal-jejak">${item.tanggal}</div>
        <div class="judul-jejak">
          <span>${item.judul}</span>
          <span aria-hidden="true">${idx === eraAktif ? "−" : "+"}</span>
        </div>
        <p class="isi-jejak">${item.detail}</p>
      </button>
    `).join("");

    linimasaEl.querySelectorAll(".jejak-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        eraAktif = Number(btn.getAttribute("data-era"));
        renderLinimasa();
      });
    });
  }

  function renderPelajaran() {
    perbaruiProgres();
    renderDaftarSila();
    renderMateriSila();
  }

  // ========================================================================
  // Alat 2: Kuis Kebangsaan Pancasila
  // ========================================================================

  function acakArray(arr) {
    const salinan = arr.slice();
    for (let i = salinan.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
    }
    return salinan;
  }

  function hentikanTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function mulaiTimer() {
    hentikanTimer();
    if (!sesiKuis.pakaiWaktu) {
      angkaTimerEl.classList.add("sembunyi");
      jalurTimerEl.classList.add("sembunyi");
      return;
    }

    sisaDetik = BATAS_DETIK;
    angkaTimerEl.classList.remove("sembunyi");
    jalurTimerEl.classList.remove("sembunyi");
    angkaTimerEl.textContent = `${sisaDetik} dtk`;
    isiTimerEl.style.width = "100%";

    timerInterval = setInterval(() => {
      sisaDetik -= 1;
      angkaTimerEl.textContent = `${Math.max(0, sisaDetik)} dtk`;
      isiTimerEl.style.width = `${(Math.max(0, sisaDetik) / BATAS_DETIK) * 100}%`;
      if (sisaDetik <= 0) {
        hentikanTimer();
        jawabSoal(-1);
      }
    }, 1000);
  }

  function tampilkanRekor() {
    if (state.skorTertinggi === null) {
      infoRekorEl.textContent = "Belum ada nilai tersimpan. Mulailah percobaan pertamamu!";
    } else {
      infoRekorEl.textContent = `Nilai tertinggi tersimpan: ${state.skorTertinggi} / 100 · Percobaan terakhir: ${state.terakhir} / 100`;
    }
  }

  document.querySelectorAll(".kartu-paket").forEach((btn) => {
    btn.addEventListener("click", () => {
      paketDipilih = btn.getAttribute("data-paket");
      document.querySelectorAll(".kartu-paket").forEach((el) => {
        const aktif = el === btn;
        el.classList.toggle("dipilih", aktif);
        el.setAttribute("aria-checked", String(aktif));
      });
    });
  });

  function ambilSoalUntukPaket(paket) {
    const teracak = acakArray(BANK_SOAL);
    if (paket === "ringkas") return teracak.slice(0, 6);
    if (paket === "standar") return teracak.slice(0, 10);
    return teracak;
  }

  function mulaiSesiKuis() {
    sesiKuis = {
      soal: ambilSoalUntukPaket(paketDipilih),
      indeks: 0,
      skor: 0,
      streak: 0,
      streakTertinggi: 0,
      sudahJawab: false,
      pakaiWaktu: cekWaktu.checked,
      nilaiAkhir: 0,
      riwayat: []
    };
    layarMulaiKuis.classList.add("sembunyi");
    layarHasilKuis.classList.add("sembunyi");
    layarSoalKuis.classList.remove("sembunyi");
    kanvasPiagam.classList.add("sembunyi");
    tampilkanSoal();
  }

  function tampilkanSoal() {
    const s = sesiKuis.soal[sesiKuis.indeks];
    const total = sesiKuis.soal.length;
    sesiKuis.sudahJawab = false;

    posisiSoalEl.textContent = `Soal ${sesiKuis.indeks + 1} dari ${total}`;
    tagTopikEl.textContent = s.topik;
    skorSementaraEl.textContent = `Benar: ${sesiKuis.skor}`;
    progresKuisEl.style.width = `${(sesiKuis.indeks / total) * 100}%`;
    teksSoalEl.textContent = s.soal;

    if (sesiKuis.streak >= 2) {
      lencanaStreakEl.textContent = `Beruntun ${sesiKuis.streak}×`;
      lencanaStreakEl.classList.remove("sembunyi");
    } else {
      lencanaStreakEl.classList.add("sembunyi");
    }

    kotakPembahasanEl.className = "kotak-pembahasan";
    btnSoalBerikut.classList.add("sembunyi");
    btnSoalBerikut.textContent = sesiKuis.indeks === total - 1 ? "Lihat Hasil Akhir" : "Soal Berikutnya";

    const huruf = ["A", "B", "C", "D"];
    daftarPilihanEl.innerHTML = s.pilihan.map((teks, i) => `
      <button type="button" class="pilihan-btn" data-index="${i}">
        <span class="huruf-pilihan">${huruf[i]}</span>
        <span class="pilihan-teks">${teks}</span>
      </button>
    `).join("");

    daftarPilihanEl.querySelectorAll(".pilihan-btn").forEach((btn) => {
      btn.addEventListener("click", () => jawabSoal(Number(btn.getAttribute("data-index"))));
    });

    mulaiTimer();
  }

  function jawabSoal(indeksPilih) {
    if (sesiKuis.sudahJawab) return;
    sesiKuis.sudahJawab = true;
    hentikanTimer();

    const s = sesiKuis.soal[sesiKuis.indeks];
    const benar = indeksPilih === s.benar;
    const waktuHabis = indeksPilih === -1;

    if (benar) {
      sesiKuis.skor += 1;
      sesiKuis.streak += 1;
      if (sesiKuis.streak > sesiKuis.streakTertinggi) {
        sesiKuis.streakTertinggi = sesiKuis.streak;
      }
      bunyikanNada("benar");
    } else {
      sesiKuis.streak = 0;
      bunyikanNada("salah");
    }

    sesiKuis.riwayat.push({ soal: s, dipilih: indeksPilih, benar, waktuHabis });

    skorSementaraEl.textContent = `Benar: ${sesiKuis.skor}`;
    progresKuisEl.style.width = `${((sesiKuis.indeks + 1) / sesiKuis.soal.length) * 100}%`;

    if (sesiKuis.streak >= 2) {
      lencanaStreakEl.textContent = `Beruntun ${sesiKuis.streak}×`;
      lencanaStreakEl.classList.remove("sembunyi");
    } else {
      lencanaStreakEl.classList.add("sembunyi");
    }

    daftarPilihanEl.querySelectorAll(".pilihan-btn").forEach((btn, i) => {
      btn.disabled = true;
      if (i === s.benar) {
        btn.classList.add("benar");
      } else if (i === indeksPilih && !benar) {
        btn.classList.add("salah");
      } else {
        btn.classList.add("redup");
      }
    });

    kotakPembahasanEl.className = `kotak-pembahasan tampil ${benar ? "benar" : "salah"}`;
    if (waktuHabis) {
      statusPembahasanEl.textContent = "Waktu habis — simak pembahasan berikut.";
    } else {
      statusPembahasanEl.textContent = benar ? "Tepat sekali!" : "Belum tepat — mari simak pembahasannya.";
    }
    isiPembahasanEl.textContent = s.bahas;
    btnSoalBerikut.classList.remove("sembunyi");
  }

  function lanjutSoal() {
    if (!sesiKuis.sudahJawab) return;
    if (sesiKuis.indeks < sesiKuis.soal.length - 1) {
      sesiKuis.indeks += 1;
      tampilkanSoal();
    } else {
      tampilkanHasil();
    }
  }

  function munculkanPercikan() {
    const wrap = document.getElementById("percikanWrap");
    wrap.innerHTML = "";
    const warna = ["#8f171a", "#b51f23", "#d4a73c", "#f2d67c", "#fff8dc"];
    for (let i = 0; i < 40; i++) {
      const el = document.createElement("div");
      el.className = "percikan";
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = warna[i % warna.length];
      el.style.animationDelay = `${Math.random() * 0.45}s`;
      el.style.animationDuration = `${1.9 + Math.random() * 1.1}s`;
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      wrap.appendChild(el);
    }
    setTimeout(() => { wrap.innerHTML = ""; }, 3700);
  }

  function tampilkanHasil() {
    const total = sesiKuis.soal.length;
    const nilai = Math.round((sesiKuis.skor / total) * 100);
    sesiKuis.nilaiAkhir = nilai;

    state.terakhir = nilai;
    if (state.skorTertinggi === null || nilai > state.skorTertinggi) {
      state.skorTertinggi = nilai;
    }
    simpanState();

    layarSoalKuis.classList.add("sembunyi");
    layarHasilKuis.classList.remove("sembunyi");

    document.getElementById("angkaSkorAkhir").textContent = nilai;
    document.getElementById("rasioBenar").textContent = `${sesiKuis.skor} / ${total} benar`;
    document.getElementById("statistikStreak").textContent =
      `Rangkaian jawaban benar terpanjang: ${sesiKuis.streakTertinggi} soal berturut-turut`;

    const keliling = 326.7;
    const lingkar = document.getElementById("lingkarSkor");
    lingkar.style.strokeDashoffset = String(keliling);
    lingkar.style.stroke = nilai >= 80 ? "#1c6642" : nilai >= 60 ? "#c99829" : "#963322";
    requestAnimationFrame(() => {
      setTimeout(() => {
        lingkar.style.strokeDashoffset = String(keliling - (keliling * nilai) / 100);
      }, 40);
    });

    let predikat = "";
    let judul = "";
    let pesan = "";
    if (nilai === 100) {
      predikat = "Istimewa · Sempurna";
      judul = "Luar Biasa, Pemahamanmu Sangat Mantap!";
      pesan = "Seluruh pertanyaan berhasil dijawab dengan benar. Pertahankan dan terus amalkan nilai-nilai Pancasila setiap hari.";
      munculkanPercikan();
      bunyikanNada("menang");
    } else if (nilai >= 80) {
      predikat = "Sangat Baik";
      judul = "Hebat! Kamu Menguasai Materi dengan Baik";
      pesan = "Sebagian besar konsep sejarah, lambang, dan pengamalan Pancasila sudah kamu kuasai dengan baik.";
      munculkanPercikan();
      bunyikanNada("menang");
    } else if (nilai >= 60) {
      predikat = "Baik";
      judul = "Langkah yang Bagus!";
      pesan = "Fondasi pemahamanmu sudah terbentuk. Pelajari kembali bagian yang masih keliru untuk hasil lebih tinggi.";
    } else {
      predikat = "Perlu Pengulangan";
      judul = "Jangan Berkecil Hati, Mari Belajar Lagi";
      pesan = "Buka kembali Ruang Pelajaran untuk membaca ulang kisah sejarah, filosofi lambang, dan contoh pengamalan tiap sila.";
    }

    document.getElementById("predikatHasil").textContent = predikat;
    document.getElementById("judulHasil").textContent = judul;
    document.getElementById("pesanHasil").textContent = pesan;

    // Rekap per topik
    const petaTopik = {};
    sesiKuis.riwayat.forEach((r) => {
      const t = r.soal.topik;
      if (!petaTopik[t]) petaTopik[t] = { benar: 0, total: 0 };
      petaTopik[t].total += 1;
      if (r.benar) petaTopik[t].benar += 1;
    });

    document.getElementById("daftarTopikHasil").innerHTML = Object.entries(petaTopik).map(([nama, stat]) => {
      const persen = Math.round((stat.benar / stat.total) * 100);
      return `
        <div class="baris-topik">
          <div class="baris-topik-nama">${nama}</div>
          <div class="jalur-progres">
            <div class="isi-progres" style="width:${persen}%;background:${persen === 100 ? "var(--hijau)" : persen >= 50 ? "var(--emas-terang)" : "var(--salah)"}"></div>
          </div>
          <div class="baris-topik-nilai">${stat.benar}/${stat.total}</div>
        </div>
      `;
    }).join("");

    // Tinjauan jawaban salah
    const salahSaja = sesiKuis.riwayat.filter((r) => !r.benar);
    const tinjauanWrap = document.getElementById("tinjauanWrap");
    const daftarTinjauan = document.getElementById("daftarTinjauan");
    if (salahSaja.length > 0) {
      tinjauanWrap.classList.remove("sembunyi");
      daftarTinjauan.innerHTML = salahSaja.map((r) => `
        <div class="item-tinjauan">
          <strong>${r.soal.soal}</strong>
          <span class="jwb-benar">Jawaban tepat: ${r.soal.pilihan[r.soal.benar]}</span>
          <span style="color:var(--tinta-sekunder);">${r.soal.bahas}</span>
        </div>
      `).join("");
    } else {
      tinjauanWrap.classList.add("sembunyi");
    }
  }

  // Gambar piagam emas Nusantara pada Canvas
  function gambarPiagam(namaPeserta) {
    const ctx = kanvasPiagam.getContext("2d");
    const w = kanvasPiagam.width;
    const h = kanvasPiagam.height;

    // Latar kertas gading emas hangat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#fffdf6");
    grad.addColorStop(1, "#f2e5c5");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Pita merah pusaka dengan lis emas di sisi kiri & kanan
    ctx.fillStyle = "#8f171a";
    ctx.fillRect(0, 0, 26, h);
    ctx.fillRect(w - 26, 0, 26, h);
    ctx.fillStyle = "#d4a73c";
    ctx.fillRect(26, 0, 5, h);
    ctx.fillRect(w - 31, 0, 5, h);

    // Bingkai ganda emas
    const gradEmas = ctx.createLinearGradient(0, 0, w, h);
    gradEmas.addColorStop(0, "#e9c96c");
    gradEmas.addColorStop(0.5, "#9e7114");
    gradEmas.addColorStop(1, "#d4a73c");

    ctx.strokeStyle = gradEmas;
    ctx.lineWidth = 6;
    ctx.strokeRect(54, 46, w - 108, h - 92);
    ctx.lineWidth = 1.8;
    ctx.strokeRect(68, 60, w - 136, h - 120);

    // Ornamen sudut wajik merah–emas
    [[68, 60], [w - 68, 60], [68, h - 60], [w - 68, h - 60]].forEach(([x, y]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "#8f171a";
      ctx.strokeStyle = "#d4a73c";
      ctx.lineWidth = 2;
      ctx.fillRect(-7, -7, 14, 14);
      ctx.strokeRect(-7, -7, 14, 14);
      ctx.restore();
    });

    // Medali bintang emas atas
    ctx.save();
    ctx.translate(w / 2, 138);
    ctx.fillStyle = "#1a130b";
    ctx.strokeStyle = gradEmas;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#8f171a";
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#f2d67c";
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 23 : 10;
      const sud = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = Math.cos(sud) * r;
      const py = Math.sin(sud) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Teks utama piagam
    ctx.textAlign = "center";
    ctx.fillStyle = "#8f171a";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("PENDIDIKAN KEBANGSAAN INDONESIA", w / 2, 218);

    ctx.fillStyle = "#1f180d";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText("Piagam Penghargaan", w / 2, 282);

    ctx.fillStyle = "#574a37";
    ctx.font = "italic 22px Georgia, serif";
    ctx.fillText("Diberikan dengan bangga kepada:", w / 2, 340);

    ctx.fillStyle = "#8f171a";
    ctx.font = "bold 50px Georgia, serif";
    ctx.fillText(namaPeserta, w / 2, 414);

    // Garis bawah nama
    ctx.strokeStyle = gradEmas;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 270, 436);
    ctx.lineTo(w / 2 + 270, 436);
    ctx.stroke();

    const total = sesiKuis.soal.length;
    ctx.fillStyle = "#1f180d";
    ctx.font = "23px system-ui, sans-serif";
    ctx.fillText("Atas partisipasi dalam Kuis Kebangsaan Pancasila dengan capaian:", w / 2, 492);

    ctx.fillStyle = "#1c6642";
    ctx.font = "bold 46px Georgia, serif";
    ctx.fillText(`Nilai ${sesiKuis.nilaiAkhir} / 100`, w / 2, 558);

    ctx.fillStyle = "#574a37";
    ctx.font = "20px system-ui, sans-serif";
    ctx.fillText(`(${sesiKuis.skor} dari ${total} soal dijawab benar · Rangkaian beruntun terbaik: ${sesiKuis.streakTertinggi})`, w / 2, 598);

    const tgl = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    ctx.fillStyle = "#786a53";
    ctx.font = "italic 19px Georgia, serif";
    ctx.fillText(`Diterbitkan pada ${tgl} · Bhinneka Tunggal Ika`, w / 2, 668);

    kanvasPiagam.classList.remove("sembunyi");
  }

  btnBuatPiagam.addEventListener("click", () => {
    const nama = (inputNamaPeserta.value || "").trim() || "Pelajar Nusantara";
    gambarPiagam(nama);
    try {
      const tautan = document.createElement("a");
      tautan.download = `piagam-pancasila-${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
      tautan.href = kanvasPiagam.toDataURL("image/png");
      tautan.click();
    } catch (e) {
      // Pratinjau tetap muncul di kanvas
    }
  });

  btnMulaiSesiKuis.addEventListener("click", mulaiSesiKuis);
  btnSoalBerikut.addEventListener("click", lanjutSoal);

  document.getElementById("btnUlangiKuis").addEventListener("click", () => {
    hentikanTimer();
    layarHasilKuis.classList.add("sembunyi");
    layarMulaiKuis.classList.remove("sembunyi");
    tampilkanRekor();
  });

  document.getElementById("btnKembaliPelajaran").addEventListener("click", () => {
    pindahAlat("pelajaran", true);
  });

  document.addEventListener("keydown", (e) => {
    if (!alatKuis.classList.contains("aktif")) return;
    if (layarSoalKuis.classList.contains("sembunyi")) return;

    const k = e.key.toLowerCase();
    const petaHuruf = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    if (Object.prototype.hasOwnProperty.call(petaHuruf, k) && !sesiKuis.sudahJawab) {
      jawabSoal(petaHuruf[k]);
    } else if (k === "enter" && sesiKuis.sudahJawab) {
      e.preventDefault();
      lanjutSoal();
    }
  });

  // Inisialisasi awal
  renderPelajaran();
  renderLinimasa();
  tampilkanRekor();
})();
