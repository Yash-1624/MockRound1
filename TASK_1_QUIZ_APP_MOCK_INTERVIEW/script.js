const questions = [
    {
        question: "Which language runs in the browser?",
        options: ["Java", "C++", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheet"
        ],
        answer: 1
    },
    {
        question: "Which tag is used for JavaScript in HTML?",
        options: ["<js>", "<script>", "<javascript>", "<code>"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionCount = document.getElementById("question-count");
const timerDisplay = document.getElementById("timer");
const scoreText = document.getElementById("score-text");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

function showScreen(screen) {
    startScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    screen.classList.add("active");
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showScreen(quizScreen);
    loadQuestion();
}

function loadQuestion() {
    resetState();

    let q = questions[currentQuestion];
    questionText.innerText = q.question;
    questionCount.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option");

        button.addEventListener("click", () =>
            selectOption(button, index)
        );

        optionsContainer.appendChild(button);
    });

    startTimer();
}

function resetState() {
    clearInterval(timer);
    nextBtn.disabled = true;
    optionsContainer.innerHTML = "";
    timeLeft = 10;
}

function startTimer() {
    timerDisplay.innerText = `Time Left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = `Time Left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            showCorrectAnswer();
            nextBtn.disabled = false;
        }
    }, 1000);
}

function selectOption(button, index) {
    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach(btn => btn.disabled = true);

    if (index === correctAnswer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        options[correctAnswer].classList.add("correct");
    }

    nextBtn.disabled = false;
}

function showCorrectAnswer() {
    const correctAnswer = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options[correctAnswer].classList.add("correct");
    options.forEach(btn => btn.disabled = true);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);
    showScreen(resultScreen);
    scoreText.innerText =
        `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    showScreen(quizScreen);
    loadQuestion();
}