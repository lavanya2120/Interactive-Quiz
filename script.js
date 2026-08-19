// ===============================
// QUIZ QUESTIONS
// ===============================

const questions = [

    {
        question:
            "Which language is used to create the structure of a webpage?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],

        answer: "HTML"
    },


    {
        question:
            "Which language is used to style a webpage?",

        options: [
            "HTML",
            "CSS",
            "C++",
            "Java"
        ],

        answer: "CSS"
    },


    {
        question:
            "Which language is mainly used to add interactivity to webpages?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        answer: "JavaScript"
    },


    {
        question:
            "Which symbol is used for a single-line comment in JavaScript?",

        options: [
            "//",
            "##",
            "<!--",
            "**"
        ],

        answer: "//"
    },


    {
        question:
            "Which HTML tag is used to create a hyperlink?",

        options: [
            "<p>",
            "<a>",
            "<h1>",
            "<img>"
        ],

        answer: "<a>"
    }

];


// ===============================
// VARIABLES
// ===============================

let currentQuestion = 0;

let score = 0;

let answered = false;


// ===============================
// HTML ELEMENTS
// ===============================

const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const questionNumberElement =
    document.getElementById("question-number");

const scoreElement =
    document.getElementById("score");

const nextButton =
    document.getElementById("next-btn");

const quizBox =
    document.getElementById("quiz-box");

const resultBox =
    document.getElementById("result-box");

const finalScore =
    document.getElementById("final-score");

const restartButton =
    document.getElementById("restart-btn");


// ===============================
// SHOW QUESTION
// ===============================

function showQuestion() {

    answered = false;

    nextButton.disabled = true;


    const current =
        questions[currentQuestion];


    questionElement.textContent =
        current.question;


    questionNumberElement.textContent =
        "Question " +
        (currentQuestion + 1) +
        " of " +
        questions.length;


    scoreElement.textContent =
        "Score: " + score;


    // Remove previous options

    optionsElement.innerHTML = "";


    // Create new option buttons

    current.options.forEach(function(optionText) {

        const button =
            document.createElement("button");


        button.className =
            "option";


        button.textContent =
            optionText;


        button.addEventListener(
            "click",
            function() {

                checkAnswer(
                    button,
                    optionText
                );

            }
        );


        optionsElement.appendChild(button);

    });

}


// ===============================
// CHECK ANSWER
// ===============================

function checkAnswer(
    clickedButton,
    selectedAnswer
) {

    // Prevent selecting multiple answers

    if (answered) {
        return;
    }


    answered = true;


    const correctAnswer =
        questions[currentQuestion].answer;


    // Get all option buttons

    const allButtons =
        document.querySelectorAll(".option");


    // Show correct answer

    allButtons.forEach(function(button) {

        if (
            button.textContent ===
            correctAnswer
        ) {

            button.classList.add(
                "correct"
            );

        }

    });


    // Check selected answer

    if (
        selectedAnswer ===
        correctAnswer
    ) {

        score++;


        scoreElement.textContent =
            "Score: " + score;

    }

    else {

        clickedButton.classList.add(
            "wrong"
        );

    }


    // Enable Next button

    nextButton.disabled = false;

}


// ===============================
// NEXT BUTTON
// ===============================

nextButton.addEventListener(
    "click",
    function() {

        if (!answered) {
            return;
        }


        currentQuestion++;


        // More questions available

        if (
            currentQuestion <
            questions.length
        ) {

            showQuestion();

        }

        // Quiz completed

        else {

            quizBox.classList.add(
                "hide"
            );


            resultBox.classList.remove(
                "hide"
            );


            finalScore.textContent =
                "You scored " +
                score +
                " out of " +
                questions.length +
                "!";

        }

    }
);


// ===============================
// RESTART BUTTON
// ===============================

restartButton.addEventListener(
    "click",
    function() {

        currentQuestion = 0;

        score = 0;


        resultBox.classList.add(
            "hide"
        );


        quizBox.classList.remove(
            "hide"
        );


        showQuestion();

    }
);


// ===============================
// START QUIZ
// ===============================

showQuestion();