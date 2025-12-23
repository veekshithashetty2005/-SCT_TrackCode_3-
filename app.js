const quizData = [
    {
        question: "Which language runs in a web browser?",
        options: ["java", "c", "python", "JavaScript"],
        correct: "d"
    },
    {
        question: "What does CSS stand for?",
        options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
        correct: "b"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hypertext Markup Language", "Helicopters Terminals Motorboats Lamborghinis", "None", "None"],
        correct: "a"
    },
    {
        question: "What year was JavaScript launched?",
        options: ["1996", "1995", "1994", "None"],
        correct: "b"
    },
    {
        question: "JS Stands for?",
        options: ["javascript", "java Shell", "jdk script", "None"],
        correct: "a"
    }
];

const quiz = document.getElementById("quiz"),
      questionElement = document.getElementById("question"),
      answerElements = document.querySelectorAll(".answer"),
      options = ["a_text", "b_text", "c_text", "d_text"].map(id =>
        document.getElementById(id)
      ),
      submitButton = document.getElementById("submit"),
      scoreButton = document.getElementById("score");

let currentQuiz = 0, score = 0;

function loadQuiz() {
    resetSelection();
    let qData = quizData[currentQuiz];
    questionElement.innerText = qData.question;
    qData.options.forEach((option, i) => options[i].innerText = option);
}

function resetSelection() {
    answerElements.forEach(ans => ans.checked = false);
}

function getSelected() {
    for (let ans of answerElements) {
        if (ans.checked) {
            return ans.id;
        }
    }
    return null;
}

submitButton.onclick = function () {
    let selected = getSelected();
    if (selected === null) return;

    if (selected === quizData[currentQuiz].correct) {
        score++;
    }

    currentQuiz++;

    if (currentQuiz < quizData.length) {
        loadQuiz();
    } else {
        showResult();
    }
};

function showResult() {
    quiz.innerHTML = `
        <h2>You answered ${score} out of ${quizData.length} correctly</h2>
        <button onclick="disScore()">Score</button><br/>
        <button onclick="location.reload();">Play Again</button>
    `;
}

scoreButton.onclick = function () {
    alert(`Your current score: ${score * 10}`);
};

function disScore() {
    alert(`Your final score is: ${score * 10}`);
}

loadQuiz();
