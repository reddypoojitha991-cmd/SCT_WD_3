const questions = [
{
    question: "Which language is used for webpage styling?",
    answers: [
        { text: "HTML", correct: false },
        { text: "CSS", correct: true },
        { text: "Python", correct: false },
        { text: "Java", correct: false }
    ]
},
{
    question: "What does HTML stand for?",
    answers: [
        { text: "Hyper Text Markup Language", correct: true },
        { text: "High Text Machine Language", correct: false },
        { text: "Hyper Tool Markup Language", correct: false },
        { text: "Home Text Markup Language", correct: false }
    ]
},
{
    question: "Which language makes websites interactive?",
    answers: [
        { text: "CSS", correct: false },
        { text: "HTML", correct: false },
        { text: "JavaScript", correct: true },
        { text: "SQL", correct: false }
    ]
},
{
    question: "Which company developed JavaScript?",
    answers: [
        { text: "Microsoft", correct: false },
        { text: "Google", correct: false },
        { text: "Netscape", correct: true },
        { text: "Apple", correct: false }
    ]
},
{
    question: "Which tag is used for links?",
    answers: [
        { text: "Anchor Tag (a)", correct: true },
        { text: "link", correct: false },
        { text: "href", correct: false },
        { text: "url", correct: false }
    ]
}
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const questionNumber = document.getElementById("question-number");

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    nextBtn.innerHTML = "Next Question ➜";
    showQuestion();
}

function showQuestion() {
    resetState();

    let q = questions[currentQuestion];

    questionNumber.innerHTML =
        `Question ${currentQuestion + 1}/${questions.length}`;

    questionElement.innerHTML = q.question;

    q.answers.forEach(answer => {
        const button = document.createElement("button");

        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";

    if (correct) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextBtn.style.display = "block";
}

function showScore() {
    resetState();

    questionNumber.innerHTML = "Quiz Completed 🎉";

    questionElement.innerHTML =
        `You scored ${score} out of ${questions.length}`;

    nextBtn.innerHTML = "Play Again 🔄";
    nextBtn.style.display = "block";
}

function handleNext() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextBtn.addEventListener("click", () => {
    if (currentQuestion < questions.length) {
        handleNext();
    } else {
        startQuiz();
    }
});

startQuiz();