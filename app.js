
/* =====================================
   ARABICLEARN
   MAIN JAVASCRIPT
===================================== */


/* 1. ELEMENT SELECTORS */

const navButtons = document.querySelectorAll(".nav-button");

const tabContents = document.querySelectorAll(".tab-content");

const chapterButtons = document.querySelectorAll("[data-chapter]");

const practiceButtons = document.querySelectorAll("[data-practice]");


/* 2. DATA BAB */

const chapterData = {

    1: {
        title: "الْأُسْرَةُ",
        subtitle: "Keluarga"
    },

    2: {
        title: "الْحَيَاةُ الْيَوْمِيَّةُ فِي الْمَدْرَسَةِ",
        subtitle: "Kehidupan Sehari-hari di Sekolah"
    }

};


// Menyimpan bab yang sedang dipilih
let selectedChapter = 1;


/* 3. FUNCTION UNTUK PINDAH HALAMAN */

function showPage(pageId) {

    // Ambil seluruh halaman, termasuk halaman latihan dinamis
    document.querySelectorAll(".tab-content")
        .forEach(page => {
            page.classList.remove("active");
        });

    const targetPage = document.getElementById(pageId);

    if (targetPage) {
        targetPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* 4. NAVIGASI TAB UTAMA */

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        const targetTab = button.dataset.tab;

        // Atur tombol aktif
        navButtons.forEach(nav => {
            nav.classList.remove("active");
        });

        button.classList.add("active");

        // Tampilkan halaman sesuai tab
        showPage(targetTab);

    });

});


/* 5. MEMBUKA MODUL BAB */

function openChapter(chapterNumber) {

    selectedChapter = Number(chapterNumber);

    const chapter = chapterData[selectedChapter];

    if (!chapter) return;

    // Mengubah judul halaman
    document.getElementById("detail-title").textContent =
        chapter.title;

    document.getElementById("detail-subtitle").textContent =
        chapter.subtitle;

    document.getElementById("detail-label").textContent =
        "MATERI BAB " + selectedChapter;

    // Pastikan tab Modul aktif
    navButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.tab === "modul"
        );

    });

    // Tampilkan halaman detail
    showPage("detail-bab");
    // Tampilkan materi bab yang dipilih
    renderModule(selectedChapter);
}


// Event tombol Pelajari Bab
chapterButtons.forEach(button => {

    button.addEventListener("click", () => {

        openChapter(button.dataset.chapter);

    });

});


/* 6. KEMBALI KE MODUL */

document.getElementById("back-home")
    .addEventListener("click", () => {

        navButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.tab === "modul"
            );

        });

        showPage("modul");

    });


/* 7. MEMBUKA HALAMAN LATIHAN */

function openPractice(chapterNumber) {

    selectedChapter = Number(chapterNumber);

    const chapter = chapterData[selectedChapter];

    if (!chapter) return;

    // Mengubah judul latihan
    document.getElementById("practice-title").textContent =
        "Latihan Bab " + selectedChapter;

    // Aktifkan tab latihan
    navButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.tab === "latihan"
        );

    });

    // Tampilkan halaman persiapan
    showPage("persiapan-latihan");

}


// Event tombol pilihan bab pada tab latihan
practiceButtons.forEach(button => {

    button.addEventListener("click", () => {

        openPractice(button.dataset.practice);

    });

});


/* 8. TOMBOL LATIH BAB INI */

document.getElementById("detail-practice")
    .addEventListener("click", () => {

        openPractice(selectedChapter);

    });


/* 9. KEMBALI DARI HALAMAN PERSIAPAN */

document.getElementById("back-practice")
    .addEventListener("click", () => {

        navButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.tab === "latihan"
            );

        });

        showPage("latihan");

    });


/* 10. TOMBOL MULAI LATIHAN */

document.getElementById("start-practice")
    .addEventListener("click", () => {

        startQuiz(selectedChapter);

    });


/* 11. INITIALIZATION */

document.addEventListener("DOMContentLoaded", () => {

    showPage("modul");

    console.log("ArabicLearn berhasil dijalankan!");

});
