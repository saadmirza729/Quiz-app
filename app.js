let questions = [
    {
        question: "How do you write 'Hello World' in an alert box?",
        option1: "alert('Hello World')",
        option2: "msgBox('Hello World')",
        option3: "alertBox('Hello World')",
        option4: "msg('Hello World')",
        answer: "alert('Hello World')",
    },
    {
        question: "How do you create a function in JavaScript?",
        option1: "function = myFuncton()",
        option2: "function myFunction()",
        option3: "function.myFunction()",
        option4: "None of these",
        answer: "function myFunction()",
    },
    {
        question: "How do you write an IF statement in JavaScript?",
        option1: "if i = 5 then",
        option2: "if (i == 5)",
        option3: "if i == 5",
        option4: "if i = 5",
        answer: "if (i == 5)",
    },
    {
        question: "How does a FOR loop start?",
        option1: "for (i = 0; i <= 5)",
        option2: "for i = 1 to 5",
        option3: "for (i <= 5; i++)",
        option4: "for (let i = 0; i <= 5; i++)",
        answer: "for (let i = 0; i <= 5; i++)",
    },
    {
        question: "How can you add a comment in a JavaScript?",
        option1: "'This is a comment",
        option2: "",
        option3: "//This is a comment",
        option4: "*This is a comment*",
        answer: "//This is a comment",
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        option1: "let colors = 'red', 'green', 'blue'",
        option2: "let colors = ['red', 'green', 'blue']",
        option3: "let colors = (1:'red', 2:'green', 3:'blue')",
        option4: "let colors = 1 = ('red'), 2 = ('green')",
        answer: "let colors = ['red', 'green', 'blue']",
    },
    {
        question: "How do you round the number 7.25, to the nearest integer?",
        option1: "Math.rnd(7.25)",
        option2: "Math.round(7.25)",
        option3: "round(7.25)",
        option4: "rnd(7.25)",
        answer: "Math.round(7.25)",
    },
    {
        question: "Which event occurs when the user clicks on an HTML element?",
        option1: "onmouseclick",
        option2: "onchange",
        option3: "onclick",
        option4: "onmouseover",
        answer: "onclick",
    },
    {
        question: "How do you declare a JavaScript variable?",
        option1: "v carName;",
        option2: "variable carName;",
        option3: "let carName;",
        option4: "None of these",
        answer: "let carName;",
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        option1: "*",
        option2: "x",
        option3: "=",
        option4: "-",
        answer: "=",
    }
];

let index = 0;
let score = 0;
let timer;
let timeLeft = 10; // Per question seconds

function startTimer() {
    timeLeft = 30;
    document.getElementById("time-left").innerText = timeLeft;
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time-left").innerText = timeLeft;
        if (timeLeft === 0) {
            clearInterval(timer);
            renderQuestion(); // Auto move to next on time out
        }
    }, 1000);
}

function renderQuestion() {
    // Check answer of the previous question before moving to next
    let options = document.getElementsByName('option');
    for (let i = 0; i < options.length; i++) {
        if (options[i].checked) {
            if (options[i].value === questions[index - 1].answer) {
                score++;
            }
        }
    }

    // Check if quiz is finished
    if (!questions[index]) {
        showResult();
        return;
    }

    // Display current question
    let questionBox = document.querySelector("#question");
    let optionsContainer = document.querySelector("#options-container");

    questionBox.innerHTML = `<p>${questions[index].question}</p>`;

    optionsContainer.innerHTML = `
        <label class="option-wrapper"><input type="radio" name="option" value="${questions[index].option1}">${questions[index].option1}</label>
        <label class="option-wrapper"><input type="radio" name="option" value="${questions[index].option2}">${questions[index].option2}</label>
        <label class="option-wrapper"><input type="radio" name="option" value="${questions[index].option3}">${questions[index].option3}</label>
        <label class="option-wrapper"><input type="radio" name="option" value="${questions[index].option4}">${questions[index].option4}</label>
    `;

    index++;
    startTimer();
}

function showResult() {
    clearInterval(timer);
    document.getElementById("quiz-header").classList.add("hidden");
    document.getElementById("quiz-body").classList.add("hidden");

    let resultScreen = document.getElementById("result-screen");
    resultScreen.classList.remove("hidden");
    document.getElementById("score-text").innerText = `You answered ${score} out of ${questions.length} correctly!`;
}

// Initial Call
renderQuestion();