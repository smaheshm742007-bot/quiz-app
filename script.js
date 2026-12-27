
// Quiz Questions - 20 Questions

const questions = [
    {
        question: "Which language creates the structure of a webpage?",
        answers: ["CSS", "HTML", "Python", "Java"],
        correctAnswer: "HTML"
    },
    {
        question: "Which language is used to style webpages?",
        answers: ["JavaScript", "Python", "CSS", "SQL"],
        correctAnswer: "CSS"
    },
    {
        question: "Which language makes webpages interactive?",
        answers: ["HTML", "CSS", "JavaScript", "PHP"],
        correctAnswer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        answers: ["Google", "Microsoft", "Sun Microsystems", "Apple"],
        correctAnswer: "Sun Microsystems"
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Color Style Sheet"
        ],
        correctAnswer: "Cascading Style Sheets"
    },
    {
        question: "Which tag is used to create a paragraph in HTML?",
        answers: ["<h1>", "<p>", "<div>", "<br>"],
        correctAnswer: "<p>"
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [".", "#", "*", "&"],
        correctAnswer: "#"
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        answers: ["var", "let", "const", "static"],
        correctAnswer: "const"
    },
    {
        question: "Which method displays a message in the browser console?",
        answers: ["console.log()", "print()", "display()", "show()"],
        correctAnswer: "console.log()"
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correctAnswer: "<a>"
    },
    {
        question: "Which property changes text color in CSS?",
        answers: ["background", "font-size", "color", "margin"],
        correctAnswer: "color"
    },
    {
        question: "Which method selects an element using its ID?",
        answers: [
            "getElementById()",
            "queryAll()",
            "getClass()",
            "selectId()"
        ],
        correctAnswer: "getElementById()"
    },
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property adds space inside an element?",
        answers: ["margin", "padding", "border", "outline"],
        correctAnswer: "padding"
    },
    {
        question: "Which JavaScript method adds an event listener?",
        answers: [
            "addEventListener()",
            "addClick()",
            "eventStart()",
            "listenEvent()"
        ],
        correctAnswer: "addEventListener()"
    },
    {
        question: "Which HTML tag is used to display an image?",
        answers: ["<picture>", "<img>", "<image>", "<src>"],
        correctAnswer: "<img>"
    },
    {
        question: "Which operator is used for addition in JavaScript?",
        answers: ["-", "*", "+", "/"],
        correctAnswer: "+"
    },
    {
        question: "Which database language is used to manage data?",
        answers: ["HTML", "SQL", "CSS", "XML"],
        correctAnswer: "SQL"
    },
    {
        question: "Which CSS layout system uses rows and columns?",
        answers: ["Float", "Grid", "Inline", "Static"],
        correctAnswer: "Grid"
    },
    {
        question: "Which file extension is used for JavaScript files?",
        answers: [".html", ".css", ".js", ".py"],
        correctAnswer: ".js"
    }
];

// Get HTML elements

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.textContent =
        (currentQuestionIndex + 1) + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(function(answer) {

        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", function() {
            selectAnswer(button, answer);
        });

        answerButtons.appendChild(button);

    });

}

function resetState() {

    nextButton.style.display = "none";
    answerButtons.innerHTML = "";

}

function selectAnswer(selectedButton, answer) {

    const correctAnswer =
        questions[currentQuestionIndex].correctAnswer;

    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(function(button) {

        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }

    });

    if (answer === correctAnswer) {

        score++;
        selectedButton.classList.add("correct");

    } else {

        selectedButton.classList.add("wrong");

    }

    nextButton.style.display = "block";

}

nextButton.addEventListener("click", function() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});

function showResult() {

    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreElement.textContent =
        "Your Score: " + score + " / " + questions.length;

}

restartButton.addEventListener("click", function() {

    currentQuestionIndex = 0;
    score = 0;

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    showQuestion();

});

showQuestion();
