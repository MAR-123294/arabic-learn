
/* =========================================
   ARABICLEARN - MESIN LATIHAN
   File: latihan.js
========================================= */


/* =========================================
   1. BANK SOAL DEMO
   Data lengkap akan ditambahkan di Tahap 2.6
========================================= */

const questionBank = {

    1: [
        {
            id: 1,
            tipe: "menyimak",
            pertanyaan: "Dengarkan kata berikut, lalu pilih artinya!",
            audio_teks: "أَبٌ",
            pilihan: ["Ayah", "Ibu", "Kakek", "Nenek"],
            jawaban: "Ayah"
        },
        {
            id: 2,
            tipe: "membaca",
            pertanyaan: "هَذَا أَبِي. اِسْمُهُ عَلِيٌّ.",
            teks: "هَذَا أَبِي. اِسْمُهُ عَلِيٌّ.",
            pilihan: [
                "Ini ibuku",
                "Ini ayahku",
                "Ini pamanku",
                "Ini kakekku"
            ],
            jawaban: "Ini ayahku"
        },
        {
            id: 3,
            tipe: "menulis",
            pertanyaan: "Susun kata berikut menjadi kalimat yang benar!",
            kata: ["أَبِي", "هَذَا"],
            jawaban: ["هَذَا", "أَبِي"]
        },
        {
            id: 4,
            tipe: "berbicara",
            pertanyaan: "Ucapkan kalimat Arab berikut!",
            audio_teks: "هَذَا أَبِي",
            jawaban: "هَذَا أَبِي"
        },
        {
            id: 5,
            tipe: "pasangkan",
            pertanyaan: "Pilih arti yang tepat untuk kata Arab berikut!",
            pasangan: [
                { arab: "أَبٌ", arti: "Ayah" },
                { arab: "أُمٌّ", arti: "Ibu" },
                { arab: "جَدٌّ", arti: "Kakek" },
                { arab: "جَدَّةٌ", arti: "Nenek" }
            ]
        }
    ],

    2: [
        {
            id: 6,
            tipe: "menyimak",
            pertanyaan: "Dengarkan kata berikut, lalu pilih artinya!",
            audio_teks: "مَكْتَبَةٌ",
            pilihan: ["Kantin", "Perpustakaan", "Masjid", "Taman"],
            jawaban: "Perpustakaan"
        },
        {
            id: 7,
            tipe: "membaca",
            pertanyaan: "مَدْرَسَتِي كَبِيرَةٌ وَجَمِيلَةٌ.",
            teks: "مَدْرَسَتِي كَبِيرَةٌ وَجَمِيلَةٌ.",
            pilihan: [
                "Sekolahku kecil dan bersih",
                "Sekolahku besar dan indah",
                "Rumahku besar dan indah",
                "Sekolahku jauh dan kecil"
            ],
            jawaban: "Sekolahku besar dan indah"
        },
        {
            id: 8,
            tipe: "menulis",
            pertanyaan: "Susun kata berikut menjadi kalimat yang benar!",
            kata: ["مَدْرَسَتِي", "هَذِهِ"],
            jawaban: ["هَذِهِ", "مَدْرَسَتِي"]
        },
        {
            id: 9,
            tipe: "berbicara",
            pertanyaan: "Ucapkan kalimat Arab berikut!",
            audio_teks: "هَذِهِ مَدْرَسَتِي",
            jawaban: "هَذِهِ مَدْرَسَتِي"
        },
        {
            id: 10,
            tipe: "pasangkan",
            pertanyaan: "Pasangkan fasilitas sekolah dengan artinya!",
            pasangan: [
                { arab: "مَسْجِدٌ", arti: "Masjid" },
                { arab: "مَقْصَفٌ", arti: "Kantin" },
                { arab: "مَكْتَبَةٌ", arti: "Perpustakaan" },
                { arab: "فَصْلٌ", arti: "Ruang kelas" }
            ]
        }
    ]

};


/* =========================================
   2. VARIABEL MESIN LATIHAN
========================================= */

let quizChapter = 1;
let quizQuestions = [];
let currentQuestion = 0;
let quizScore = 0;
let selectedWords = [];
let selectedPairs = {};
let selectedAnswer = null;
let questionAnswered = false;
let recognition = null;

/* =========================================
   SISTEM NYAWA DAN STREAK
========================================= */

const MAX_LIVES = 5;

let remainingLives = MAX_LIVES;

// Kunci penyimpanan streak
const STREAK_KEY = "arabicLearnStreak";
const LAST_PLAY_KEY = "arabicLearnLastPlay";

// Mengambil tanggal lokal dalam format YYYY-MM-DD
function getTodayDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Mengambil data streak
function getStreakData() {
    try {
        return Number(localStorage.getItem(STREAK_KEY)) || 0;
    } catch (error) {
        return 0;
    }
}

// Memperbarui streak ketika latihan selesai
function updateDailyStreak() {

    const today = getTodayDate();

    let streak = getStreakData();
    let lastPlay = localStorage.getItem(LAST_PLAY_KEY);

    // Jika sudah menyelesaikan latihan hari ini,
    // streak tidak bertambah lagi.
    if (lastPlay === today) {
        return streak;
    }

    if (lastPlay) {

        const previousDate = new Date(lastPlay + "T00:00:00");
        const currentDate = new Date(today + "T00:00:00");

        const difference = Math.round(
            (currentDate - previousDate) / 86400000
        );

        if (difference === 1) {
            streak++;
        } else {
            streak = 1;
        }

    } else {
        streak = 1;
    }

    try {
        localStorage.setItem(STREAK_KEY, String(streak));
        localStorage.setItem(LAST_PLAY_KEY, today);
    } catch (error) {
        console.warn("Streak tidak dapat disimpan:", error);
    }

    return streak;
}

// Mengambil streak untuk ditampilkan
function getCurrentStreak() {
    const lastPlay = localStorage.getItem(LAST_PLAY_KEY);

    // Streak dianggap 0 jika siswa melewatkan satu hari atau lebih.
    if (!lastPlay) return 0;

    const today = getTodayDate();

    const previousDate = new Date(lastPlay + "T00:00:00");
    const currentDate = new Date(today + "T00:00:00");

    const difference = Math.round(
        (currentDate - previousDate) / 86400000
    );

    if (difference > 1 || difference < 0) {
        return 0;
    }

    return getStreakData();
}


/* =========================================
   3. MEMBUAT HALAMAN LATIHAN
========================================= */

function createQuizPage() {

    if (document.getElementById("halaman-kuis")) return;

    const page = document.createElement("section");

    page.id = "halaman-kuis";
    page.className = "tab-content";

    page.innerHTML = `
        <div class="quiz-container">

            <div class="quiz-header">

                <button id="exit-quiz" class="quiz-exit">
                    ✕ Keluar
                </button>

                
<div class="quiz-progress-info">
    <span id="quiz-progress-text">Soal 1</span>
    <span id="quiz-score">⭐ 0</span>
</div>

<div class="quiz-game-status">

    <div class="game-status-item">
        <span>❤️</span>
        <strong id="quiz-lives">5</strong>
        <small>Nyawa</small>
    </div>

    <div class="game-status-item">
        <span>🔥</span>
        <strong id="quiz-streak">0</strong>
        <small>Streak</small>
    </div>

</div>


                <div class="quiz-progress">
                    <div id="quiz-progress-bar"></div>
                </div>

            </div>

            <div id="quiz-content"></div>

            <div id="quiz-feedback" class="quiz-feedback"></div>

            <button id="quiz-next" class="primary-button full-button" hidden>
                Lanjut →
            </button>

        </div>
    `;

    document.querySelector("main").appendChild(page);

    document.getElementById("exit-quiz")
        .addEventListener("click", () => {

            const confirmExit = confirm(
                "Apakah kamu yakin ingin keluar dari latihan?"
            );

            if (confirmExit) {
                showPage("persiapan-latihan");
            }

        });

    document.getElementById("quiz-next")
        .addEventListener("click", nextQuestion);

}


/* =========================================
   4. MEMULAI LATIHAN
========================================= */

function startQuiz(chapterNumber) {

    quizChapter = Number(chapterNumber);
    // Reset nyawa setiap memulai sesi baru
remainingLives = MAX_LIVES;
    quizQuestions = [...(questionBank[quizChapter] || [])];

    if (quizQuestions.length === 0) {
        alert("Belum ada soal untuk bab ini.");
        return;
    }

    currentQuestion = 0;
    quizScore = 0;

    createQuizPage();

    showPage("halaman-kuis");

    renderQuestion();
    updateLivesDisplay();
}


/* =========================================
   5. MENAMPILKAN SOAL
========================================= */

function renderQuestion() {

    const question = quizQuestions[currentQuestion];

    if (!question) return;

    selectedWords = [];
    selectedPairs = {};
    selectedAnswer = null;
    questionAnswered = false;

    const content = document.getElementById("quiz-content");

    const feedback = document.getElementById("quiz-feedback");

    const nextButton = document.getElementById("quiz-next");

    feedback.innerHTML = "";
    feedback.className = "quiz-feedback";

    nextButton.hidden = true;

    document.getElementById("quiz-progress-text").textContent =
        `Soal ${currentQuestion + 1} dari ${quizQuestions.length}`;

    document.getElementById("quiz-score").textContent =
        `⭐ ${quizScore}`;
    updateLivesDisplay();
    document.getElementById("quiz-progress-bar").style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;


    const typeNames = {
        menyimak: "🎧 MENYIMAK",
        membaca: "📖 MEMBACA",
        menulis: "✍️ MENULIS",
        berbicara: "🎤 BERBICARA",
        pasangkan: "🔗 MEMASANGKAN"
    };


    let html = `
        <div class="question-type">
            ${typeNames[question.tipe]}
        </div>

        <h2 class="question-title">
            ${question.pertanyaan}
        </h2>
    `;


    switch (question.tipe) {

        case "menyimak":
            html += renderListening(question);
            break;

        case "membaca":
            html += renderReadingQuestion(question);
            break;

        case "menulis":
            html += renderWriting(question);
            break;

        case "berbicara":
            html += renderSpeaking(question);
            break;

        case "pasangkan":
            html += renderMatching(question);
            break;

    }


    content.innerHTML = html;

    connectQuestionEvents(question);

}


/* =========================================
   6. SOAL MENYIMAK
========================================= */

function renderListening(question) {

    return `

        <div class="listening-box">

            <div class="listening-icon">🎧</div>

            <p>Dengarkan audio Bahasa Arab.</p>

            <button id="play-listening" class="audio-main-button">
                🔊 Putar Suara
            </button>

        </div>

        <div class="answer-options">

            ${question.pilihan.map((option, index) => `

                <button class="answer-option"
                    data-answer="${option}">

                    <span>${String.fromCharCode(65 + index)}</span>
                    ${option}

                </button>

            `).join("")}

        </div>

        <button id="check-answer" class="primary-button full-button">
            Periksa Jawaban
        </button>

    `;

}


/* =========================================
   7. SOAL MEMBACA
========================================= */

function renderReadingQuestion(question) {

    return `

        <div class="reading-question-box">

            <p class="arabic-text question-arabic" dir="rtl">
                ${question.teks || question.pertanyaan}
            </p>

        </div>

        <div class="answer-options">

            ${question.pilihan.map((option, index) => `

                <button class="answer-option"
                    data-answer="${option}">

                    <span>${String.fromCharCode(65 + index)}</span>
                    ${option}

                </button>

            `).join("")}

        </div>

        <button id="check-answer" class="primary-button full-button">
            Periksa Jawaban
        </button>

    `;

}


/* =========================================
   8. SOAL MENULIS
========================================= */

function renderWriting(question) {

    const shuffled = [...question.kata].sort(
        () => Math.random() - 0.5
    );

    return `

        <div class="writing-box">

            <p>Tekan kata sesuai urutan kalimat yang benar.</p>

            <div id="selected-words" class="selected-words" dir="rtl">
                <span class="word-placeholder">Susunan jawaban muncul di sini</span>
            </div>

            <div class="word-options" dir="rtl">

                ${shuffled.map((word, index) => `

                    <button class="word-button"
                        data-word="${word}"
                        data-index="${index}">

                        ${word}

                    </button>

                `).join("")}

            </div>

            <button id="reset-words" class="secondary-button">
                ↶ Ulangi
            </button>

            <button id="check-answer" class="primary-button full-button">
                Periksa Jawaban
            </button>

        </div>

    `;

}


/* =========================================
   9. SOAL BERBICARA
========================================= */

function renderSpeaking(question) {

    return `

        <div class="speaking-box">

            <p class="arabic-text speaking-text" dir="rtl">
                ${question.audio_teks}
            </p>

            <p>Ucapkan kalimat di atas melalui mikrofon.</p>

            <button id="start-microphone" class="microphone-button">
                🎤 Mulai Berbicara
            </button>

            <p id="speech-result" class="speech-result">
                Hasil ucapan akan muncul di sini.
            </p>

            <button id="skip-speaking" class="secondary-button">
                Lewati Soal
            </button>

            <button id="check-speaking" class="primary-button full-button">
                Periksa Pengucapan
            </button>

        </div>

    `;

}


/* =========================================
   10. SOAL MEMASANGKAN
========================================= */

function renderMatching(question) {

    const meanings = [...question.pasangan]
    .map(pair => pair.arti)
    .sort(() => Math.random() - 0.5);

    return `

        <div class="matching-box">

            <p>Pilih arti yang sesuai dengan setiap kata Arab.</p>

            ${question.pasangan.map((pair, index) => `

                <div class="matching-row">

                    <div class="matching-arabic arabic-text" dir="rtl">
                        ${pair.arab}
                    </div>

                    <select class="matching-select"
                        data-index="${index}">

                        <option value="">Pilih arti</option>

                        ${meanings.map(meaning => `
                            <option value="${meaning}">
                                ${meaning}
                            </option>
                        `).join("")}

                    </select>

                </div>

            `).join("")}

            <button id="check-answer" class="primary-button full-button">
                Periksa Pasangan
            </button>

        </div>

    `;

}


/* =========================================
   11. EVENT SOAL
========================================= */

function connectQuestionEvents(question) {

    // Tombol audio menyimak
    const audioButton = document.getElementById("play-listening");

    if (audioButton) {

        audioButton.addEventListener("click", () => {
            speakArabic(question.audio_teks);
        });

    }


    // Pilihan jawaban
    document.querySelectorAll(".answer-option").forEach(button => {

        button.addEventListener("click", () => {

            if (questionAnswered) return;

            document.querySelectorAll(".answer-option")
                .forEach(item => item.classList.remove("selected"));

            button.classList.add("selected");

            selectedAnswer = button.dataset.answer;

        });

    });


    // Tombol susun kata
    document.querySelectorAll(".word-button").forEach(button => {

        button.addEventListener("click", () => {

            if (questionAnswered || button.disabled) return;

            selectedWords.push(button.dataset.word);

            button.disabled = true;

            updateSelectedWords();

        });

    });


    // Reset susunan kata
    const resetButton = document.getElementById("reset-words");

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            if (questionAnswered) return;

            selectedWords = [];

            document.querySelectorAll(".word-button").forEach(button => {
                button.disabled = false;
            });

            updateSelectedWords();

        });

    }


    // Memilih pasangan
    document.querySelectorAll(".matching-select")
        .forEach(select => {

            select.addEventListener("change", () => {

                selectedPairs[select.dataset.index] = select.value;

            });

        });


    // Mikrofon
    const microphoneButton =
        document.getElementById("start-microphone");

    if (microphoneButton) {

        microphoneButton.addEventListener("click", startRecognition);

    }


    // Lewati soal berbicara
    const skipButton = document.getElementById("skip-speaking");

    if (skipButton) {

        skipButton.addEventListener("click", () => {

            if (questionAnswered) return;

            questionAnswered = true;

            showFeedback(
                "Soal dilewati. Kamu bisa lanjut ke soal berikutnya.",
                false,
                true
            );

        });

    }


    // Periksa pengucapan
    const speakingCheck = document.getElementById("check-speaking");

    if (speakingCheck) {

        speakingCheck.addEventListener("click", checkSpeaking);

    }


    // Periksa jawaban umum
    const checkButton = document.getElementById("check-answer");

    if (checkButton) {

        checkButton.addEventListener("click", () => {
            checkQuestionAnswer(question);
        });

    }

}


/* =========================================
   12. MEMPERBARUI SUSUNAN KATA
========================================= */

function updateSelectedWords() {

    const container = document.getElementById("selected-words");

    if (!container) return;

    if (selectedWords.length === 0) {

        container.innerHTML =
            '<span class="word-placeholder">Susunan jawaban muncul di sini</span>';

        return;

    }

    container.innerHTML = selectedWords.map(word => `
        <span class="selected-word">${word}</span>
    `).join("");

}


/* =========================================
   13. WEB SPEECH RECOGNITION
========================================= */

function startRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        alert(
            "Browser tidak mendukung pengenalan suara. " +
            "Silakan gunakan tombol Lewati Soal."
        );

        return;

    }

    recognition = new SpeechRecognition();

    recognition.lang = "ar-SA";
    recognition.continuous = false;
    recognition.interimResults = false;

    const resultBox = document.getElementById("speech-result");

    recognition.onstart = () => {

        resultBox.textContent = "🎤 Sedang mendengarkan...";

    };

    recognition.onresult = event => {

        const result = event.results[0][0].transcript;

        resultBox.textContent = "Ucapan terdeteksi: " + result;

        resultBox.dataset.result = result;

    };

    recognition.onerror = () => {

        resultBox.textContent =
            "Suara tidak berhasil dikenali. Coba lagi atau lewati.";

    };

    recognition.onend = () => {

        console.log("Pengenalan suara selesai.");

    };

    recognition.start();

}


/* =========================================
   14. MEMERIKSA JAWABAN BERBICARA
========================================= */

function normalizeArabic(text) {

    return text

        // Menghapus harakat
        .replace(/[\u064B-\u065F\u0670\u0640]/g, "")

        // Menyamakan beberapa bentuk huruf
        .replace(/[أإآ]/g, "ا")
        .replace(/ى/g, "ي")

        // Menghapus tanda baca
        .replace(/[.,!?؟،]/g, "")

        .trim()
        .replace(/\s+/g, " ");

}


function checkSpeaking() {

    if (questionAnswered) return;

    const resultBox = document.getElementById("speech-result");

    const spoken = resultBox.dataset.result;

    if (!spoken) {

        alert("Silakan ucapkan kalimat terlebih dahulu.");

        return;

    }

    const question = quizQuestions[currentQuestion];

    const correct =
        normalizeArabic(spoken) ===
        normalizeArabic(question.jawaban);

    questionAnswered = true;

    showFeedback(
        correct
            ? "Hebat! Pengucapanmu cocok dengan kalimat."
            : "Pengucapan belum cocok. Jawaban: " + question.jawaban,
        correct
    );

}


/* =========================================
   15. MEMERIKSA JAWABAN
========================================= */

function checkQuestionAnswer(question) {

    if (questionAnswered) return;

    let correct = false;


    switch (question.tipe) {

        case "menyimak":
        case "membaca":

            if (!selectedAnswer) {

                alert("Pilih salah satu jawaban terlebih dahulu.");

                return;

            }

            correct = selectedAnswer === question.jawaban;

            break;


        case "menulis":

            if (selectedWords.length !== question.jawaban.length) {

                alert("Susun semua kata terlebih dahulu.");

                return;

            }

            correct = selectedWords.every(
                (word, index) => word === question.jawaban[index]
            );

            break;


        case "pasangkan":

            if (Object.keys(selectedPairs).length !== question.pasangan.length) {

                alert("Lengkapi semua pasangan terlebih dahulu.");

                return;

            }

            correct = question.pasangan.every((pair, index) => {

    return selectedPairs[index] === pair.arti;

});

            break;

    }


    questionAnswered = true;

    showFeedback(
        correct
            ? "مُمْتَازٌ! Jawabanmu benar! 🎉"
            : "Belum tepat. Tetap semangat belajar!",
        correct
    );

}


/* =========================================
   16. FEEDBACK BENAR / SALAH
========================================= */


/* =========================================
   FEEDBACK + PENGURANGAN NYAWA
========================================= */

function showFeedback(message, correct, skipped = false) {

    const feedback = document.getElementById("quiz-feedback");

    if (correct) {

        quizScore += 10;

    } else if (!skipped) {

        // Jawaban salah mengurangi satu nyawa
        remainingLives--;

        // Pastikan nyawa tidak kurang dari nol
        remainingLives = Math.max(0, remainingLives);

    }

    feedback.className = correct
        ? "quiz-feedback correct"
        : "quiz-feedback incorrect";

    feedback.innerHTML = `

        <div class="feedback-icon">
            ${correct ? "🎉" : skipped ? "⏭️" : "💔"}
        </div>

        <strong>${message}</strong>

        ${!correct && !skipped ? `
            <p>Nyawa tersisa: ❤️ ${remainingLives}</p>
        ` : ""}

    `;

    document.getElementById("quiz-score").textContent =
        `⭐ ${quizScore}`;

    updateLivesDisplay();

    const nextButton = document.getElementById("quiz-next");

    nextButton.hidden = false;

    // Jika nyawa habis, ubah tombol menjadi tombol hasil
    if (remainingLives <= 0) {

        nextButton.textContent = "Lihat Hasil";

    } else {

        nextButton.textContent = "Lanjut →";

    }

}



/* =========================================
   17. SOAL BERIKUTNYA
========================================= */


/* =========================================
   SOAL BERIKUTNYA
========================================= */

function nextQuestion() {

    if (recognition) {

        try {
            recognition.stop();
        } catch (error) {
            console.log(error);
        }

    }

    // Jika nyawa habis, langsung tampilkan hasil
    if (remainingLives <= 0) {

        showQuizResult(false);

        return;

    }

    currentQuestion++;

    if (currentQuestion >= quizQuestions.length) {

        showQuizResult(true);

        return;

    }

    renderQuestion();

}



/* =========================================
   18. HASIL SEMENTARA
========================================= */


/* =========================================
   HASIL AKHIR LATIHAN
========================================= */

function showQuizResult(completed = true) {

    const content = document.getElementById("quiz-content");

    const feedback = document.getElementById("quiz-feedback");

    feedback.innerHTML = "";

    document.getElementById("quiz-next").hidden = true;

    document.getElementById("quiz-progress-bar").style.width =
        `${(currentQuestion + (completed ? 1 : 0)) / quizQuestions.length * 100}%`;

    // Streak bertambah hanya jika seluruh soal selesai
    if (completed) {
        updateDailyStreak();
    }

    const currentStreak = getCurrentStreak();

    content.innerHTML = `

        <div class="quiz-result">

            <div class="result-trophy">
                ${completed ? "🏆" : "❤️"}
            </div>

            <h2>
                ${completed ? "Latihan Selesai!" : "Nyawa Habis!"}
            </h2>

            <p class="result-subtitle">

                ${completed
                    ? "Hebat! Kamu telah menyelesaikan semua soal."
                    : "Tetap semangat! Coba lagi untuk mendapatkan skor lebih baik."
                }

            </p>

            <div class="result-score">
                ⭐ ${quizScore}
            </div>

            <p>
                Skor maksimal: ${quizQuestions.length * 10}
            </p>

            <div class="result-status">

                <div>
                    ❤️ <strong>${remainingLives}</strong>
                    <small>Nyawa tersisa</small>
                </div>

                <div>
                    🔥 <strong>${currentStreak}</strong>
                    <small>Hari streak</small>
                </div>

            </div>

            <button id="retry-quiz" class="primary-button full-button">
                ↻ Ulangi Latihan
            </button>

            <button id="finish-quiz" class="secondary-button full-button">
                Kembali ke Beranda
            </button>

        </div>

    `;

    document.getElementById("retry-quiz")
        .addEventListener("click", () => {
            startQuiz(quizChapter);
        });

    document.getElementById("finish-quiz")
        .addEventListener("click", () => {

            if (typeof navButtons !== "undefined") {

                navButtons.forEach(button => {

                    button.classList.toggle(
                        "active",
                        button.dataset.tab === "modul"
                    );

                });

            }

            showPage("modul");

        });

}


/* =========================================
   UPDATE TAMPILAN NYAWA
========================================= */

function updateLivesDisplay() {

    const livesElement = document.getElementById("quiz-lives");

    if (livesElement) {
        livesElement.textContent = remainingLives;
    }

    const streakElement = document.getElementById("quiz-streak");

    if (streakElement) {
        streakElement.textContent = getCurrentStreak();
    }

}
