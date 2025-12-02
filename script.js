// Game data - 10 questions aligned with data collection objectives
const questions = [
    {
        question: "Which method is BEST for collecting quantitative data about student study habits?",
        answers: [
            "Interview 10 students about their study routines",
            "Observe students in the library and take notes",
            "Distribute a survey with rating scales (1-5) about study frequency",
            "Ask students to write journal entries about their study experiences"
        ],
        correct: 2
    },
    {
        question: "What is a key advantage of qualitative data collection?",
        answers: [
            "It produces results that are easy to statistically analyze",
            "It provides in-depth insights into participants' experiences",
            "It requires minimal time to collect and analyze",
            "It eliminates researcher bias completely"
        ],
        correct: 1
    },
    {
        question: "Which scenario BEST justifies using a mixed-methods approach?",
        answers: [
            "You need quick numerical results for a business report",
            "You want to understand both the frequency and reasons behind smartphone usage",
            "You only have access to online survey tools",
            "Your research question requires only statistical validation"
        ],
        correct: 1
    },
    {
        question: "What makes a survey question effective for quantitative analysis?",
        answers: [
            "Open-ended questions that encourage detailed responses",
            "Questions with clear rating scales or multiple-choice options",
            "Questions that require essay-length answers",
            "Questions that change based on previous answers"
        ],
        correct: 1
    },
    {
        question: "Which data collection method is MOST suitable for exploring emotional responses to a new product?",
        answers: [
            "Online poll with yes/no questions",
            "Focus group discussions with guided questions",
            "Sales data analysis from the first month",
            "Counting website clicks on product images"
        ],
        correct: 1
    },
    {
        question: "Why might you choose interviews over surveys for qualitative data?",
        answers: [
            "Interviews are faster to analyze than survey responses",
            "Interviews allow for deeper exploration of complex topics",
            "Interviews produce numerical data that's easy to graph",
            "Interviews require less preparation than surveys"
        ],
        correct: 1
    },
    {
        question: "What is a key consideration when designing a quantitative survey?",
        answers: [
            "Using open-ended questions to capture nuances",
            "Ensuring questions are ambiguous to gather diverse opinions",
            "Including leading questions to guide respondents",
            "Using consistent scales to allow for comparison"
        ],
        correct: 3
    },
    {
        question: "Which method would BEST collect data on classroom interaction patterns?",
        answers: [
            "Administering a multiple-choice test to students",
            "Conducting structured observations with a coding system",
            "Sending home a parent feedback form",
            "Analyzing final exam scores"
        ],
        correct: 1
    },
    {
        question: "What is a limitation of relying solely on quantitative data?",
        answers: [
            "It's too expensive to collect",
            "It may miss contextual factors and underlying reasons",
            "It requires advanced mathematical knowledge",
            "It can't be collected digitally"
        ],
        correct: 1
    },
    {
        question: "How can you ensure reliability in qualitative data collection?",
        answers: [
            "Use the same survey questions for all participants",
            "Have multiple researchers code data independently",
            "Only collect data from large sample sizes",
            "Use random sampling techniques exclusively"
        ],
        correct: 1
    }
];

// Game state
let currentQuestion = 0;
let score = 0;
let answered = false;

// DOM elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const submitFeedbackBtn = document.getElementById('submit-feedback');
const currentQElement = document.getElementById('current-q');
const questionElement = document.getElementById('question');
const answersContainer = document.getElementById('answers');
const scoreValue = document.getElementById('score-value');
const finalScore = document.getElementById('final-score');
const correctCount = document.getElementById('correct-count');
const percentage = document.getElementById('percentage');
const feedbackTextarea = document.getElementById('feedback');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');

// Initialize game
function initGame() {
    currentQuestion = 0;
    score = 0;
    scoreValue.textContent = score;
    showQuestion();
    updateQuestionCounter();
}

// Show current question
function showQuestion() {
    resetState();
    const current = questions[currentQuestion];
    questionElement.innerText = current.question;
    
    current.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.classList.add('answer-btn');
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
}

// Reset answer button states
function resetState() {
    answered = false;
    nextBtn.classList.add('hidden');
    while (answersContainer.firstChild) {
        answersContainer.removeChild(answersContainer.firstChild);
    }
}

// Handle answer selection
function selectAnswer(selectedIndex) {
    if (answered) return;
    answered = true;
    
    const current = questions[currentQuestion];
    const buttons = Array.from(answersContainer.children);
    
    // Highlight correct/incorrect answers
    buttons.forEach((button, index) => {
        if (index === current.correct) {
            button.classList.add('correct');
        } else if (index === selectedIndex) {
            button.classList.add('incorrect');
        }
    });
    
    // Update score and play sound
    if (selectedIndex === current.correct) {
        score++;
        scoreValue.textContent = score;
        correctSound.play().catch(e => console.log("Audio play failed:", e));
    } else {
        wrongSound.play().catch(e => console.log("Audio play failed:", e));
    }
    
    // Show next button
    nextBtn.classList.remove('hidden');
}

// Move to next question or show game over
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        updateQuestionCounter();
        showQuestion();
    } else {
        showGameOver();
    }
}

// Update question counter
function updateQuestionCounter() {
    currentQElement.textContent = currentQuestion + 1;
}

// Show game over screen
function showGameOver() {
    gameScreen.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
    
    finalScore.textContent = score;
    correctCount.textContent = score;
    percentage.textContent = Math.round((score / questions.length) * 100);
}

// Reset game state
function resetGame() {
    gameOverScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    feedbackTextarea.value = '';
}

// Event Listeners
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    initGame();
});

nextBtn.addEventListener('click', nextQuestion);

playAgainBtn.addEventListener('click', () => {
    gameOverScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    initGame();
});

submitFeedbackBtn.addEventListener('click', () => {
    const feedback = feedbackTextarea.value.trim();
    if (feedback) {
        alert('Thank you for your feedback!\n\nQuantitative data: ' + score + '/10\nQualitative: "' + feedback + '"');
    } else {
        alert('Please share your thoughts to complete the data collection!');
    }
});