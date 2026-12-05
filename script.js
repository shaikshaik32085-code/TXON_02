
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            "Java",
            "CSS",
            "Python",
            "SQL"
        ],
        correct: 1
    },
    {
        question: "Which language makes websites interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        answers: [
            "<link>",
            "<a>",
            "<p>",
            "<h1>"
        ],
        correct: 1
    },
    {
        question: "Which symbol selects an ID in CSS?",
        answers: [
            ".",
            "#",
            "*",
            "@"
        ],
        correct: 1
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");
const questionCount = document.getElementById("question-count");
const progress = document.getElementById("progress");
const feedback = document.getElementById("feedback");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    resultBox.style.display = "none";
    document.getElementById("question").style.display = "block";
    answerButtons.style.display = "grid";
    document.querySelector(".quiz-info").style.display = "flex";
    document.querySelector(".progress-bar").style.display = "block";
    nextButton.style.display = "none";
    showQuestion();
}

function showQuestion() {
    answered = false;

    let q = questions[currentQuestion];

    questionElement.innerText = q.question;
    questionCount.innerText =
        `Question ${currentQuestion + 1}/${questions.length}`;

    scoreElement.innerText = `Score: ${score}`;
    progress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    feedback.innerText = "";
    answerButtons.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.innerText = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answerButtons.appendChild(button);
    });
}

function checkAnswer(selected, selectedButton) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;
    const buttons = answerButtons.children;

    if (selected === correctAnswer) {
        score++;
        selectedButton.classList.add("correct");
        feedback.innerText = "Correct Answer!";
        feedback.style.color = "#35d69a";
    } else {
        selectedButton.classList.add("wrong");
        buttons[correctAnswer].classList.add("correct");
        feedback.innerText = "Wrong Answer!";
        feedback.style.color = "#ff7188";
    }

    Array.from(buttons).forEach(button => {
        button.disabled = true;
    });

    scoreElement.innerText = `Score: ${score}`;
    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    nextButton.style.display = "block";

    if (currentQuestion === questions.length - 1) {
        nextButton.innerText = "View Result";
    }
}

function showResult() {
    questionElement.style.display = "none";
    answerButtons.style.display = "none";
    document.querySelector(".quiz-info").style.display = "none";
    document.querySelector(".progress-bar").style.display = "none";
    feedback.innerText = "";
    nextButton.style.display = "none";

    resultBox.style.display = "block";

    finalScore.innerText =
        `Your Score: ${score}/${questions.length}`;

    if (score === questions.length) {
        message.innerText = "Excellent! Perfect Score!";
    } else if (score >= 3) {
        message.innerText = "Good Job! Keep Practicing!";
    } else {
        message.innerText = "Keep Learning! Try Again!";
    }
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

restartButton.addEventListener("click", startQuiz);

startQuiz();
