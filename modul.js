
/* =========================================
   ARABICLEARN - MODUL PEMBELAJARAN
   File: modul.js
   Bab 1: الأسرة
   Bab 2: الحياة اليومية في المدرسة
========================================= */


/* =========================================
   1. FUNGSI SUARA ARAB
========================================= */

function speakArabic(text) {

    if (!("speechSynthesis" in window)) {
        alert("Browser belum mendukung suara Arab.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "ar-SA";
    speech.rate = 0.8;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}


/* =========================================
   2. DATA BAB 1 - KELUARGA
========================================= */

const moduleBab1 = {

    title: "الْأُسْرَةُ",
    subtitle: "Keluarga",

    vocabulary: [

        {
            category: "Anggota Keluarga",
            items: [
                ["أَبٌ", "Ayah"],
                ["أُمٌّ", "Ibu"],
                ["عَمٌّ", "Paman dari ayah"],
                ["عَمَّةٌ", "Bibi dari ayah"],
                ["خَالٌ", "Paman dari ibu"],
                ["جَدٌّ", "Kakek"],
                ["جَدَّةٌ", "Nenek"],
                ["حَفِيدٌ", "Cucu laki-laki"],
                ["حَفِيدَةٌ", "Cucu perempuan"]
            ]
        },

        {
            category: "Profesi",
            items: [
                ["مُدَرِّسَةٌ", "Guru perempuan"],
                ["مُوَظَّفٌ", "Pegawai"],
                ["طَبِيبٌ", "Dokter"],
                ["جُنْدِيٌّ", "Tentara"],
                ["شُرْطِيٌّ", "Polisi"],
                ["مُهَنْدِسٌ", "Insinyur"],
                ["مُبَرْمِجٌ", "Programmer"],
                ["طَبَّاخٌ", "Koki"],
                ["خَيَّاطَةٌ", "Penjahit perempuan"]
            ]
        },

        {
            category: "Sifat Manusia",
            items: [
                ["أَمِينٌ", "Jujur / dapat dipercaya"],
                ["كَرِيمٌ", "Dermawan"],
                ["مَاهِرٌ", "Terampil"],
                ["نَشِيطٌ", "Rajin / aktif"],
                ["شُجَاعٌ", "Berani"],
                ["مُطِيعٌ", "Patuh"],
                ["مُجْتَهِدٌ", "Bersungguh-sungguh"],
                ["نِظَامِيٌّ", "Disiplin"],
                ["صَابِرٌ", "Sabar"],
                ["لَطِيفٌ", "Lembut / baik hati"]
            ]
        }

    ],

    dialogs: [

        {
            title: "Percakapan: Keluarga Sam'an",
            lines: [
                ["مَرْحَبًا أَهْلًا وَسَهْلًا.", "Selamat datang."],
                ["اِسْمِي سَمْعَانُ. أَنَا طَالِبٌ فِي الْمَدْرَسَةِ الثَّانَوِيَّةِ.", "Namaku Sam'an. Aku siswa di sekolah menengah."],
                ["هَذِهِ أُسْرَتِي.", "Ini keluargaku."],
                ["هَذَا أَبِي، اِسْمُهُ عَبْدُ اللَّهِ. هُوَ طَبِيبٌ.", "Ini ayahku, namanya Abdullah. Dia seorang dokter."],
                ["هُوَ أَبٌ شُجَاعٌ وَكَرِيمٌ.", "Dia ayah yang berani dan dermawan."],
                ["هَذِهِ أُمِّي، اِسْمُهَا مَرْيَمُ.", "Ini ibuku, namanya Maryam."],
                ["هِيَ رَبَّةُ الْبَيْتِ.", "Dia adalah ibu rumah tangga."],
                ["هِيَ أُمٌّ لَطِيفَةٌ.", "Dia ibu yang baik hati."],
                ["ذَلِكَ أَخِي، اِسْمُهُ فَاتِحٌ.", "Itu kakak/adik laki-lakiku, namanya Fatih."],
                ["هُوَ طَالِبٌ فِي الْجَامِعَةِ.", "Dia mahasiswa di universitas."],
                ["وَتِلْكَ أُخْتِي، اِسْمُهَا عَائِشَةُ.", "Dan itu saudara perempuanku, namanya Aisyah."],
                ["هِيَ تِلْمِيذَةٌ فِي الْمَدْرَسَةِ الْمُتَوَسِّطَةِ.", "Dia siswi di sekolah menengah pertama."]
            ]
        }

    ],

    reading: {

        title: "أُسْرَةُ السَّيِّدِ مُحَمَّدٍ نَبِيلٍ",

        lines: [
            [
                "هَذِهِ أُسْرَةُ السَّيِّدِ مُحَمَّدٍ نَبِيلٍ.",
                "Ini adalah keluarga Tuan Muhammad Nabil."
            ],
            [
                "السَّيِّدُ مُحَمَّدُ نَبِيلٍ لَهُ زَوْجَةٌ اِسْمُهَا السَّيِّدَةُ عَزِيزَةُ.",
                "Tuan Muhammad Nabil mempunyai seorang istri bernama Ibu Azizah."
            ],
            [
                "السَّيِّدُ مُحَمَّدُ نَبِيلٍ وَالسَّيِّدَةُ عَزِيزَةُ لَهُمَا بِنْتَانِ اِثْنَتَانِ.",
                "Tuan Muhammad Nabil dan Ibu Azizah mempunyai dua anak perempuan."
            ],
            [
                "الْأُولَى اِسْمُهَا فَرِيحَةُ وَالثَّانِيَةُ اِسْمُهَا فَنِيَّةُ.",
                "Anak pertama bernama Fariha dan anak kedua bernama Faniyah."
            ],
            [
                "وَابْنٌ وَاحِدٌ اِسْمُهُ فَرْحَانُ.",
                "Mereka juga mempunyai seorang anak laki-laki bernama Farhan."
            ],
            [
                "السَّيِّدُ مُحَمَّدُ نَبِيلٍ مُهَنْدِسٌ. هُوَ أَبٌ نِظَامِيٌّ.",
                "Tuan Muhammad Nabil adalah seorang insinyur. Dia ayah yang disiplin."
            ],
            [
                "هُوَ يُحِبُّ قِرَاءَةَ الْكُتُبِ.",
                "Dia suka membaca buku."
            ],
            [
                "السَّيِّدَةُ عَزِيزَةُ مُوَظَّفَةٌ بِالْإِدَارَةِ الْحُكُومِيَّةِ.",
                "Ibu Azizah adalah pegawai di kantor pemerintahan."
            ],
            [
                "هِيَ أُمٌّ لَطِيفَةٌ وَهِيَ تُحِبُّ التَّدْبِيرَ الْمَنْزِلِيَّ.",
                "Dia ibu yang baik hati dan suka mengurus rumah tangga."
            ],
            [
                "فَرِيحَةُ طَالِبَةٌ بِالْجَامِعَةِ الْحُكُومِيَّةِ.",
                "Fariha adalah mahasiswi di universitas negeri."
            ],
            [
                "هِيَ بِنْتٌ مَاهِرَةٌ مُطِيعَةٌ.",
                "Dia anak perempuan yang terampil dan patuh."
            ],
            [
                "تُحِبُّ التَّصْوِيرَ وَقِرَاءَةَ الْكُتُبِ.",
                "Dia suka fotografi dan membaca buku."
            ],
            [
                "فَرْحَانُ طَالِبٌ بِالْمَدْرَسَةِ الثَّانَوِيَّةِ.",
                "Farhan adalah siswa sekolah menengah atas."
            ],
            [
                "هُوَ وَلَدٌ نَشِيطٌ. يُحِبُّ السِّبَاحَةَ وَكُرَةَ الْقَدَمِ.",
                "Dia anak laki-laki yang aktif. Dia suka berenang dan sepak bola."
            ],
            [
                "أَمَّا فَنِيَّةُ فَتِلْمِيذَةٌ صَغِيرَةٌ بِالْمَدْرَسَةِ الْإِبْتِدَائِيَّةِ.",
                "Adapun Faniyah adalah siswi kecil di sekolah dasar."
            ],
            [
                "هِيَ بِنْتٌ مُجْتَهِدَةٌ. تُحِبُّ اِسْتِمَاعَ الْغِنَاءِ.",
                "Dia anak perempuan yang rajin. Dia suka mendengarkan lagu."
            ],
            [
                "أُسْرَةُ السَّيِّدِ مُحَمَّدٍ نَبِيلٍ أُسْرَةٌ سَعِيدَةٌ.",
                "Keluarga Tuan Muhammad Nabil adalah keluarga yang bahagia."
            ],
            [
                "تَسْكُنُ هَذِهِ الْأُسْرَةُ فِي بَيْتٍ بَسِيطٍ.",
                "Keluarga ini tinggal di rumah yang sederhana."
            ]
        ]

    },

    grammar: [

        {
            title: "اِسْمُ الْإِشَارَةِ",
            subtitle: "Kata tunjuk",
            headers: ["Untuk", "Dekat", "Jauh"],
            rows: [
                ["Laki-laki", "هَذَا", "ذَلِكَ"],
                ["Perempuan", "هَذِهِ", "تِلْكَ"]
            ]
        },

        {
            title: "الضَّمِيرُ الْمُنْفَصِلُ",
            subtitle: "Kata ganti terpisah",
            headers: ["Jenis", "Laki-laki", "Perempuan"],
            rows: [
                ["Orang ketiga tunggal", "هُوَ", "هِيَ"],
                ["Orang ketiga dua", "هُمَا", "هُمَا"],
                ["Orang ketiga jamak", "هُمْ", "هُنَّ"],
                ["Orang kedua tunggal", "أَنْتَ", "أَنْتِ"],
                ["Orang kedua dua", "أَنْتُمَا", "أَنْتُمَا"],
                ["Orang kedua jamak", "أَنْتُمْ", "أَنْتُنَّ"],
                ["Orang pertama", "أَنَا", "أَنَا"],
                ["Orang pertama jamak", "نَحْنُ", "نَحْنُ"]
            ]
        }

    ],

    quote: {
        arabic: "رِضَى اللَّهِ فِي رِضَى الْوَالِدَيْنِ",
        meaning: "Ridha Allah terdapat pada ridha kedua orang tua."
    }

};


/* =========================================
   3. DATA BAB 2 - KEHIDUPAN DI SEKOLAH
========================================= */

const moduleBab2 = {

    title: "الْحَيَاةُ الْيَوْمِيَّةُ فِي الْمَدْرَسَةِ",
    subtitle: "Kehidupan Sehari-hari di Sekolah",

    vocabulary: [

        {
            category: "Hari dalam Seminggu",
            items: [
                ["الْأَحَدُ", "Minggu"],
                ["الْإِثْنَيْنِ", "Senin"],
                ["الثُّلَاثَاءُ", "Selasa"],
                ["الْأَرْبِعَاءُ", "Rabu"],
                ["الْخَمِيسُ", "Kamis"],
                ["الْجُمُعَةُ", "Jumat"],
                ["السَّبْتُ", "Sabtu"]
            ]
        },

        {
            category: "Keterangan Waktu",
            items: [
                ["الْآنَ", "Sekarang"],
                ["هَذَا الْيَوْمَ", "Hari ini"],
                ["غَدًا", "Besok"],
                ["أَمْسِ", "Kemarin"],
                ["قَبْلَ", "Sebelum"],
                ["بَعْدَ", "Sesudah"]
            ]
        },

        {
            category: "Mata Pelajaran",
            items: [
                ["التَّرْبِيَةُ الْإِسْلَامِيَّةُ", "Pendidikan Agama Islam"],
                ["التَّرْبِيَةُ الْوَطَنِيَّةُ", "Pendidikan Kewarganegaraan"],
                ["التَّارِيخُ", "Sejarah"],
                ["عِلْمُ الْحَيَاةِ", "Biologi"],
                ["عِلْمُ وَصْفِ الْإِنْسَانِ", "Antropologi"],
                ["اللُّغَةُ الْإِنْجِلِيزِيَّةُ", "Bahasa Inggris"],
                ["اللُّغَةُ الْجَاوِيَّةُ", "Bahasa Jawa"],
                ["التَّرْبِيَةُ الْبَدَنِيَّةُ وَالرِّيَاضِيَّةُ وَالصِّحَّةُ", "Pendidikan Jasmani, Olahraga, dan Kesehatan"],
                ["عِلْمُ الِاقْتِصَادِ", "Ekonomi"],
                ["اللُّغَةُ الْإِنْدُونِيسِيَّةُ", "Bahasa Indonesia"],
                ["الرِّيَاضِيَّاتُ", "Matematika"],
                ["الْكِيمِيَاءُ", "Kimia"],
                ["الْفِيزِيَاءُ", "Fisika"],
                ["الْجُغْرَافِيَا", "Geografi"],
                ["عِلْمُ الْمَعْلُومَاتِ", "Informatika"],
                ["عِلْمُ الِاجْتِمَاعِ", "Sosiologi"]
            ]
        },

        {
            category: "Bilangan Urutan 1–10",
            items: [
                ["الْأُولَى", "Pertama"],
                ["الثَّانِيَةُ", "Kedua"],
                ["الثَّالِثَةُ", "Ketiga"],
                ["الرَّابِعَةُ", "Keempat"],
                ["الْخَامِسَةُ", "Kelima"],
                ["السَّادِسَةُ", "Keenam"],
                ["السَّابِعَةُ", "Ketujuh"],
                ["الثَّامِنَةُ", "Kedelapan"],
                ["التَّاسِعَةُ", "Kesembilan"],
                ["الْعَاشِرَةُ", "Kesepuluh"]
            ]
        },

        {
            category: "Bangunan dan Fasilitas Sekolah",
            items: [
                ["فَصْلٌ", "Ruang kelas"],
                ["مَسْجِدٌ", "Masjid"],
                ["مَكْتَبَةٌ", "Perpustakaan"],
                ["مَقْصَفٌ", "Kantin"],
                ["مَعْمَلُ اللُّغَةِ", "Laboratorium bahasa"],
                ["مَعْمَلُ الْحَاسُوبِ", "Laboratorium komputer"],
                ["مُخْتَبَرُ الْعُلُومِ الطَّبِيعِيَّةِ", "Laboratorium IPA"],
                ["غُرْفَةُ الصِّحَّةِ", "Ruang kesehatan"],
                ["غُرْفَةُ الْمُدَرِّسِينَ", "Ruang guru"],
                ["حَدِيقَةٌ", "Taman"],
                ["حَمَّامٌ", "Kamar mandi"],
                ["مَخْفَرٌ", "Pos keamanan"]
            ]
        },

        {
            category: "ظَرْفُ الْمَكَانِ – Keterangan Tempat",
            items: [
                ["فِي", "Di / dalam"],
                ["عَلَى", "Di atas"],
                ["فَوْقَ", "Di atas"],
                ["تَحْتَ", "Di bawah"],
                ["أَمَامَ", "Di depan"],
                ["وَرَاءَ", "Di belakang"],
                ["جَانِبَ", "Di samping"],
                ["بَيْنَ", "Di antara"]
            ]
        }

    ],

    dialogs: [

        {
            title: "Percakapan Umar dan Faris",
            lines: [
                ["أَهْلًا يَا عُمَرُ، كَيْفَ أَصْبَحْتَ؟", "Halo Umar, bagaimana kabarmu pagi ini?"],
                ["أَهْلًا بِكَ، أَصْبَحْتُ بِخَيْرٍ وَسُرُورٍ، وَكَيْفَ أَنْتَ؟", "Halo, aku baik dan gembira. Bagaimana denganmu?"],
                ["وَأَنَا كَذَلِكَ، أُحِبُّ الدَّرْسَ هَذَا الْيَوْمَ.", "Aku juga. Aku menyukai pelajaran hari ini."],
                ["أَيُّ دَرْسٍ؟", "Pelajaran apa?"],
                ["حِصَّةُ الرِّيَاضِيَّاتِ مِنَ الْأُولَى حَتَّى الثَّالِثَةِ، ثُمَّ حِصَّةُ الْفِيزِيَاءِ الرَّابِعَةُ.", "Pelajaran matematika dari jam pertama sampai ketiga, kemudian pelajaran fisika pada jam keempat."],
                ["رَائِعٌ، أَنَا فِي الْحِصَّةِ الْأُولَى حَتَّى الثَّالِثَةِ أَدْرُسُ الْفِيزِيَاءَ، ثُمَّ عِلْمَ الْحَيَاةِ وَالتَّارِيخَ فِي الْحِصَّةِ الْأَخِيرَةِ.", "Hebat. Pada jam pertama sampai ketiga aku belajar fisika, kemudian biologi dan sejarah pada jam terakhir."],
                ["فِي أَيِّ يَوْمٍ دَرْسُ الْكِيمِيَاءِ؟", "Pada hari apa pelajaran kimia?"],
                ["فِي يَوْمِ الْأَرْبِعَاءِ، وَأَنْتَ؟", "Pada hari Rabu. Bagaimana denganmu?"],
                ["أَنَا فِي يَوْمِ الْخَمِيسِ.", "Aku pada hari Kamis."],
                ["وَاهْ، لَقَدْ رَنَّ الْجَرَسُ، حَمَاسَةً يَا فَارِسُ!", "Wah, bel sudah berbunyi. Semangat, Faris!"],
                ["نَعَمْ، مَعَنَا النَّجَاحُ.", "Ya, kesuksesan bersama kita."]
            ]
        },

        {
            title: "Percakapan Aminah dan Fatimah",
            lines: [
                ["أَهْلًا وَسَهْلًا فِي مَدْرَسَتِي يَا فَاطِمَةُ.", "Selamat datang di sekolahku, Fatimah."],
                ["أَهْلًا بِكِ، سُبْحَانَ اللَّهِ مَا أَجْمَلَ مَدْرَسَتَكِ! مَدْرَسَتُكِ كَبِيرَةٌ جِدًّا.", "Terima kasih. Masya Allah, betapa indah sekolahmu! Sekolahmu sangat besar."],
                ["الْحَمْدُ لِلَّهِ، شُكْرًا.", "Alhamdulillah, terima kasih."],
                ["عَلَى فِكْرَةٍ، مَاذَا فِي مَدْرَسَتِكِ؟", "Ngomong-ngomong, apa saja yang ada di sekolahmu?"],
                ["فِيهَا غُرْفَةُ الْمُدَرِّسِينَ وَمَكْتَبَةٌ وَقَاعَةُ الِاجْتِمَاعِ وَغُرْفَةُ الصِّحَّةِ وَغَيْرُ ذَلِكَ.", "Di sana ada ruang guru, perpustakaan, aula pertemuan, ruang kesehatan, dan lainnya."],
                ["هَلْ فِي مَدْرَسَتِكِ مَعْمَلٌ؟", "Apakah di sekolahmu ada laboratorium?"],
                ["نَعَمْ، هَذَا مَعْمَلُ اللُّغَةِ وَذَلِكَ مَعْمَلُ الْحَاسُوبِ، وَهُنَاكَ مُخْتَبَرُ الْعُلُومِ الطَّبِيعِيَّةِ.", "Ya, ini laboratorium bahasa, itu laboratorium komputer, dan di sana ada laboratorium IPA."],
                ["أَيْنَ فَصْلُكِ؟", "Di mana kelasmu?"],
                ["ذَلِكَ فَصْلِي.", "Itu kelasku."],
                ["مَاذَا فِي فَصْلِكِ؟", "Apa yang ada di kelasmu?"],
                ["فِي فَصْلِي سَبُّورَةٌ وَكَرَاسِيُّ وَمَكَاتِبُ وَغَيْرُهَا.", "Di kelasku ada papan tulis, kursi, meja, dan lainnya."],
                ["هَلْ فِي فَصْلِكِ الشَّاشَةُ؟", "Apakah di kelasmu ada layar?"],
                ["طَبْعًا مَوْجُودَةٌ.", "Tentu saja ada."],
                ["مَا وَجَدْتُ الْمَقْصَفَ، أَيْنَ الْمَقْصَفُ؟", "Aku belum menemukan kantin. Di mana kantin?"],
                ["هَيَّا بِنَا إِلَى الْمَقْصَفِ. الْمَقْصَفُ وَرَاءَ الْمَدْرَسَةِ.", "Ayo kita ke kantin. Kantin berada di belakang sekolah."],
                ["هَيَّا هَيَّا، أَنَا جَوْعَانُ.", "Ayo, ayo, aku lapar."]
            ]
        }

    ],

    reading: {

        title: "هَذِهِ مَدْرَسَتِي",

        lines: [
            [
                "هَذِهِ مَدْرَسَتِي.",
                "Ini adalah sekolahku."
            ],
            [
                "مَدْرَسَتِي كَبِيرَةٌ وَوَاسِعَةٌ وَجَمِيلَةٌ وَنَظِيفَةٌ.",
                "Sekolahku besar, luas, indah, dan bersih."
            ],
            [
                "فِيهَا الْمَبَانِي الْكَثِيرَةُ فِي الْمَدْرَسَةِ.",
                "Di sekolah terdapat banyak bangunan."
            ],
            [
                "فِي الْمَدْرَسَةِ عَشَرَةُ فُصُولٍ.",
                "Di sekolah terdapat sepuluh ruang kelas."
            ],
            [
                "مُدِيرُ الْمَدْرَسَةِ الْأُسْتَاذُ إِبْرَاهِيمُ، هُوَ فِي إِدَارَتِهِ.",
                "Kepala sekolah adalah Bapak Ibrahim. Beliau berada di ruang kantornya."
            ],
            [
                "وَالْأُسْتَاذُ أَحْمَدُ مَكِّي حَسَنٌ مُدَرِّسُ اللُّغَةِ الْعَرَبِيَّةِ، هُوَ فِي غُرْفَةِ الْمُدَرِّسِينَ.",
                "Bapak Ahmad Makki Hasan adalah guru bahasa Arab. Beliau berada di ruang guru."
            ],
            [
                "وَالْأُسْتَاذَةُ حَلِيمَةُ مُدَرِّسَةُ الْكِيمِيَاءِ، هِيَ فِي الْمُخْتَبَرِ.",
                "Ibu Halimah adalah guru kimia. Beliau berada di laboratorium."
            ],
            [
                "وَالْأُسْتَاذَةُ يَاسْمِينُ مُوَظَّفَةُ الْمَكْتَبَةِ، هِيَ فِي الْمَكْتَبَةِ.",
                "Ibu Yasmin adalah petugas perpustakaan. Beliau berada di perpustakaan."
            ],
            [
                "هَذَا فَصْلِي.",
                "Ini adalah kelasku."
            ],
            [
                "فَصْلِي صَغِيرٌ، لَكِنَّهُ جَمِيلٌ وَنَظِيفٌ.",
                "Kelasku kecil, tetapi indah dan bersih."
            ],
            [
                "فِي فَصْلِي شَاشَةٌ وَاحِدَةٌ وَسَبُّورَتَانِ اِثْنَتَانِ وَكَرَاسِيُّ وَمَكَاتِبُ.",
                "Di kelasku ada satu layar, dua papan tulis, kursi, dan meja."
            ],
            [
                "أَصْدِقَائِي فِي فَصْلِي عَشَرَةُ طُلَّابٍ وَعَشْرُ طَالِبَاتٍ.",
                "Teman-temanku di kelas terdiri atas sepuluh siswa laki-laki dan sepuluh siswi."
            ],
            [
                "الْآنَ اِسْتِرَاحَةٌ، بَعْضُ أَصْدِقَائِي فِي الْمَقْصَفِ وَبَعْضُهُمْ فِي الْمَيْدَانِ.",
                "Sekarang waktu istirahat. Sebagian temanku berada di kantin dan sebagian lainnya di lapangan."
            ]
        ]

    },

    grammar: [

        {
            title: "ظَرْفُ الْمَكَانِ",
            subtitle: "Keterangan tempat",
            headers: ["Bahasa Arab", "Arti Indonesia"],
            rows: [
                ["فِي", "Di / dalam"],
                ["عَلَى", "Di atas"],
                ["فَوْقَ", "Di atas"],
                ["تَحْتَ", "Di bawah"],
                ["أَمَامَ", "Di depan"],
                ["وَرَاءَ", "Di belakang"],
                ["جَانِبَ", "Di samping"],
                ["بَيْنَ", "Di antara"]
            ]
        }

    ],

    quote: {
        arabic: "اُطْلُبِ الْعِلْمَ وَلَوْ بِالصِّينِ",
        meaning: "Tuntutlah ilmu walaupun sampai ke negeri Cina."
    }

};


/* =========================================
   4. MEMBUAT KARTU KOSAKATA
========================================= */

function renderVocabulary(categories) {

    return categories.map(category => `

        <div class="module-subsection">

            <h3 class="subsection-title">
                ${category.category}
            </h3>

            <div class="vocabulary-grid">

                ${category.items.map(item => `

                    <article class="vocab-card">

                        <div class="vocab-arabic" dir="rtl">
                            ${item[0]}
                        </div>

                        <div class="vocab-meaning">
                            ${item[1]}
                        </div>

                        <button
                            class="sound-button"
                            data-speak="${item[0]}"
                            aria-label="Dengarkan ${item[0]}">

                            🔊 Dengarkan

                        </button>

                    </article>

                `).join("")}

            </div>

        </div>

    `).join("");

}


/* =========================================
   5. MEMBUAT DIALOG
========================================= */

function renderDialogs(dialogs) {

    return dialogs.map(dialog => `

        <div class="dialog-card">

            <h3 class="subsection-title">
                ${dialog.title}
            </h3>

            <div class="dialog-lines">

                ${dialog.lines.map((line, index) => `

                    <article class="dialog-line">

                        <div class="dialog-number">
                            ${index + 1}
                        </div>

                        <div class="dialog-text">

                            <p class="arabic-text" dir="rtl">
                                ${line[0]}
                            </p>

                            <p class="translation">
                                ${line[1]}
                            </p>

                        </div>

                        <button
                            class="sound-button small-sound"
                            data-speak="${line[0]}"
                            aria-label="Putar dialog">

                            🔊

                        </button>

                    </article>

                `).join("")}

            </div>

        </div>

    `).join("");

}


/* =========================================
   6. MEMBUAT BACAAN
========================================= */

function renderReading(reading) {

    return `

        <div class="reading-card">

            <h3 class="reading-title arabic-text" dir="rtl">
                ${reading.title}
            </h3>

            ${reading.lines.map((line, index) => `

                <article class="reading-line">

                    <div class="reading-number">
                        ${index + 1}
                    </div>

                    <div class="reading-content">

                        <p class="arabic-text" dir="rtl">
                            ${line[0]}
                        </p>

                        <p class="translation">
                            ${line[1]}
                        </p>

                    </div>

                    <button
                        class="sound-button small-sound"
                        data-speak="${line[0]}"
                        aria-label="Dengarkan kalimat">

                        🔊

                    </button>

                </article>

            `).join("")}

        </div>

    `;

}


/* =========================================
   7. MEMBUAT TABEL TATA BAHASA
========================================= */

function renderGrammar(grammar) {

    return grammar.map(table => `

        <div class="grammar-card">

            <h3 class="arabic-text grammar-title" dir="rtl">
                ${table.title}
            </h3>

            <p class="grammar-subtitle">
                ${table.subtitle}
            </p>

            <div class="table-wrapper">

                <table class="grammar-table">

                    <thead>
                        <tr>
                            ${table.headers.map(header => `
                                <th>${header}</th>
                            `).join("")}
                        </tr>
                    </thead>

                    <tbody>

                        ${table.rows.map(row => `

                            <tr>
                                ${row.map((cell, index) => `

                                    <td class="${index > 0 ? 'arabic-cell' : ''}">
                                        ${cell}
                                    </td>

                                `).join("")}
                            </tr>

                        `).join("")}

                    </tbody>

                </table>

            </div>

        </div>

    `).join("");

}


/* =========================================
   8. MEMBUAT MUTIARA KATA
========================================= */

function renderQuote(quote) {

    return `

        <div class="quote-card">

            <span class="quote-icon">✦</span>

            <p class="arabic-text quote-arabic" dir="rtl">
                ${quote.arabic}
            </p>

            <p class="quote-meaning">
                ${quote.meaning}
            </p>

            <button
                class="sound-button"
                data-speak="${quote.arabic}">

                🔊 Dengarkan

            </button>

        </div>

    `;

}


/* =========================================
   9. MENAMPILKAN SELURUH MODUL
========================================= */

function renderModule(chapterNumber) {

    const container = document.getElementById("module-content");

    if (!container) return;

    const data = Number(chapterNumber) === 1
        ? moduleBab1
        : moduleBab2;

    container.innerHTML = `

        <div class="module-navigation">

            <button class="module-nav-button" data-section="kosakata">
                📚 Kosakata
            </button>

            <button class="module-nav-button" data-section="dialog">
                💬 Dialog
            </button>

            <button class="module-nav-button" data-section="bacaan">
                📖 Bacaan
            </button>

            <button class="module-nav-button" data-section="grammar">
                📝 Tata Bahasa
            </button>

        </div>


        <section class="module-section" id="section-kosakata">

            <div class="module-section-heading">
                <span>📚</span>
                <div>
                    <h2>Kosakata</h2>
                    <p>Pelajari kata-kata penting dalam bab ini.</p>
                </div>
            </div>

            ${renderVocabulary(data.vocabulary)}

        </section>


        <section class="module-section" id="section-dialog">

            <div class="module-section-heading">
                <span>💬</span>
                <div>
                    <h2>Dialog / Percakapan</h2>
                    <p>Dengarkan dan pelajari setiap kalimat.</p>
                </div>
            </div>

            ${renderDialogs(data.dialogs)}

        </section>


        <section class="module-section" id="section-bacaan">

            <div class="module-section-heading">
                <span>📖</span>
                <div>
                    <h2>Bacaan</h2>
                    <p>Baca teks dan dengarkan pelafalannya.</p>
                </div>
            </div>

            ${renderReading(data.reading)}

        </section>


        <section class="module-section" id="section-grammar">

            <div class="module-section-heading">
                <span>📝</span>
                <div>
                    <h2>Tata Bahasa</h2>
                    <p>Pelajari kaidah Bahasa Arab.</p>
                </div>
            </div>

            ${renderGrammar(data.grammar)}

        </section>


        ${renderQuote(data.quote)}


        <button class="primary-button full-button module-practice-button" id="module-practice">

            🎮 Latih Bab Ini →

        </button>

    `;


    // Tombol suara
    container.querySelectorAll("[data-speak]").forEach(button => {

        button.addEventListener("click", () => {

            speakArabic(button.dataset.speak);

        });

    });


    // Navigasi antarbagian materi
    container.querySelectorAll("[data-section]").forEach(button => {

        button.addEventListener("click", () => {

            const section = document.getElementById(
                "section-" + button.dataset.section
            );

            if (section) {

                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // Tombol latihan bab
    document.getElementById("module-practice")
        .addEventListener("click", () => {

            openPractice(chapterNumber);

        });

}
