// Application Logic

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Store { questionId, selectedIndex, isCorrect }
let timerInterval;
let timeLeft = 0; // Set dynamically
let selectedLanguage = 'en'; // Default

// UI Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const nextBtn = document.getElementById('next-btn');
const timerDisplay = document.getElementById('timer');

// Logic: Time Limits
function getTimeLimit(count) {
    if (count <= 10) return 8 * 60;   // 8 mins
    if (count <= 20) return 15 * 60;  // 15 mins
    if (count <= 30) return 25 * 60;  // 25 mins
    if (count <= 40) return 35 * 60;  // 35 mins
    return 45 * 60;                   // 50 -> 45 mins
}

function startQuiz() {
    // Capture Language
    const langSelect = document.getElementById('language-select');
    selectedLanguage = langSelect ? langSelect.value : 'en';

    welcomeScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    quizScreen.classList.add('fade-in');

    // Init Logic
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];

    // Set Timer
    timeLeft = getTimeLimit(questions.length);
    updateTimerUI();
    startTimer();

    loadQuestion();
}

function startTimer() {
    // Clear any existing
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerUI();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showResults(); // Auto finish
        }
    }, 1000);
}

function updateTimerUI() {
    const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const secs = String(timeLeft % 60).padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;

    // Warning color
    if (timeLeft < 60) timerDisplay.style.color = 'var(--error)';
    else timerDisplay.style.color = 'var(--text-muted)';
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];

    questionText.textContent = `${q.id}. ${q.text}`;
    progressText.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;

    // Clear old options
    optionsContainer.innerHTML = '';

    // Create Buttons
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-option';
        btn.textContent = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });

    // Reset Next Button
    nextBtn.style.opacity = '0.5';
    nextBtn.style.pointerEvents = 'none';
}

let selectedOptionIndex = null;

function selectOption(index, btnElement) {
    selectedOptionIndex = index;

    // Visual Select
    const allBtns = optionsContainer.querySelectorAll('.btn-option');
    allBtns.forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');

    // Enable Next
    nextBtn.style.opacity = '1';
    nextBtn.style.pointerEvents = 'auto';
}

function nextQuestion() {
    // Save Answer
    const q = questions[currentQuestionIndex];
    const isCorrect = selectedOptionIndex === q.correct;

    userAnswers.push({
        question: q,
        selected: selectedOptionIndex,
        isCorrect: isCorrect
    });

    if (isCorrect) score++;

    // Advance
    currentQuestionIndex++;
    selectedOptionIndex = null;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('fade-in');

    const scoreDisplay = document.getElementById('score-display');
    const feedbackMsg = document.getElementById('feedback-msg');

    // Simple Score: Correct / Total
    scoreDisplay.textContent = `${score}/${questions.length}`;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) feedbackMsg.textContent = "Perfect Score! You are a Grammar Master.";
    else if (percentage >= 80) feedbackMsg.textContent = "Great job! Very close to perfection.";
    else if (percentage >= 50) feedbackMsg.textContent = "Good effort. Review the explanations below.";
    else feedbackMsg.textContent = "Keep practicing. Study the translations and rules.";

    renderMistakes();
}

function renderMistakes() {
    const container = document.getElementById('mistakes-container');
    container.innerHTML = '';

    const wrongAnswers = userAnswers.filter(a => !a.isCorrect);

    if (wrongAnswers.length === 0) {
        container.innerHTML = '<p style="text-align:center; color: var(--success);">No mistakes found! Perfect.</p>';
        return;
    }

    wrongAnswers.forEach(item => {
        const q = item.question;
        const card = document.createElement('div');
        card.className = 'mistake-card';

        // Translation Logic
        let explanationDisplay = q.explanation; // Default English
        let langLabel = "English Explanation";

        if (selectedLanguage !== 'en' && q.translations && q.translations[selectedLanguage]) {
            // Show Selected Language
            explanationDisplay = q.translations[selectedLanguage];
            const langNames = {
                vi: "Giải thích (Vietnamese)",
                zh: "解释 (Chinese)",
                tr: "Açıklama (Turkish)",
                pt: "Explicação (Portuguese)",
                fr: "Explication (French)"
            };
            langLabel = langNames[selectedLanguage] || "Explanation";
        }

        card.innerHTML = `
            <div class="mistake-header">Question ${q.id}: ${q.text}</div>
            <div style="color: var(--error); margin-bottom: 5px;">❌ You chose: ${q.options[item.selected]}</div>
            <div style="color: var(--success); margin-bottom: 10px;">✅ Correct: ${q.options[q.correct]}</div>

            <div class="expert-tip">
                <i data-lucide="lightbulb" style="min-width: 16px;"></i>
                <div style="width: 100%;">
                    <div style="font-weight: 600; margin-bottom: 4px;">${langLabel}:</div>
                    <div>${explanationDisplay}</div>
                </div>
            </div>
        `;

        container.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
}
