// Banco de dados de perguntas do Quiz
const questions = [
    {
        question: "Quanto tempo, em média, as sacolas plásticas levam para se decompor na natureza?",
        answers: [
            { text: "Até 50 anos", correct: false },
            { text: "Cerca de 100 anos", false: false },
            { text: "Mais de 400 anos", correct: true },
            { text: "Elas não se decompõem", correct: false }
        ],
        feedback: "As sacolas plásticas levam mais de 400 anos para se decompor. Reduzir seu uso e adotar ecobags é fundamental!"
    },
    {
        question: "Qual dos seguintes materiais NÃO é reciclável?",
        answers: [
            { text: "Papel de jornal", correct: false },
            { text: "Espelho", correct: true },
            { text: "Lata de alumínio", correct: false },
            { text: "Garrafa PET", correct: false }
        ],
        feedback: "Espelhos, vidros de janelas, cerâmicas e tubos de TV não são recicláveis devido à sua composição química e temperatura de fusão."
    },
    {
        question: "O que significa o conceito dos '3 Rs' da sustentabilidade?",
        answers: [
            { text: "Reciclar, Remover, Revezar", correct: false },
            { text: "Reduzir, Reutilizar, Reciclar", correct: true },
            { text: "Reforestar, Recuperar, Recompor", correct: false },
            { text: "Repensar, Resgatar, Rotacionar", correct: false }
        ],
        feedback: "Os 3 Rs são: Reduzir (consumir menos), Reutilizar (dar nova vida ao que já temos) e Reciclar (transformar o resíduo em matéria-prima)."
    },
    {
        question: "Qual setor consome a maior quantidade de água potável no mundo?",
        answers: [
            { text: "Uso doméstico (banho, limpeza)", correct: false },
            { text: "Indústria têxtil", correct: false },
            { text: "Agricultura e Pecuária", correct: true },
            { text: "Produção de bebidas", correct: false }
        ],
        feedback: "Segundo a ONU, a agricultura e a produção de alimentos respondem por cerca de 70% de todo o consumo de água doce do planeta."
    },
    {
        question: "Qual das seguintes fontes de energia é considerada totalmente renovável e limpa?",
        answers: [
            { text: "Gás Natural", correct: false },
            { text: "Carvão Mineral", correct: false },
            { text: "Energia Solar", correct: true },
            { text: "Energia Nuclear", correct: false }
        ],
        feedback: "A energia solar vem de uma fonte inesgotável (o Sol) e não emite gases de efeito estufa durante sua geração."
    }
];

// Elementos da Interface (DOM)
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const questionNumber = document.getElementById('question-number');
const progressBar = document.getElementById('progress-bar');
const feedbackContainer = document.getElementById('feedback-container');
const feedbackText = document.getElementById('feedback-text');
const correctAnswersSpan = document.getElementById('correct-answers');
const totalQuestionsSpan = document.getElementById('total-questions');
const resultMessage = document.getElementById('result-message');

let currentQuestionIndex = 0;
let score = 0;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});
restartBtn.addEventListener('click', startQuiz);

// Inicia o Jogo
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    startScreen.classList.add('hide');
    resultScreen.classList.add('hide');
    quizScreen.classList.remove('hide');
    setNextQuestion();
}

// Configura a próxima pergunta
function setNextQuestion() {
    resetState();
    showQuestion(questions[currentQuestionIndex]);
    updateProgress();
}

// Renderiza a pergunta e botões na tela
function showQuestion(question) {
    questionText.innerText = question.question;
    questionNumber.innerText = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
    
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('answer-btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

// Limpa os estados do HTML antes da nova pergunta
function resetState() {
    feedbackContainer.classList.add('hide');
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// Atualiza a barra de progresso verde no topo
function updateProgress() {
    const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
}

// Trata a escolha do usuário
function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    
    if (isCorrect) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('incorrect');
    }

    // Revela a resposta correta caso o usuário tenha errado e bloqueia cliques extras
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true;
    });

    // Mostra o Feedback automático
    feedbackText.innerText = questions[currentQuestionIndex].feedback;
    feedbackContainer.classList.remove('hide');

    // Se for a última pergunta, muda o texto do botão
    if (questions.length > currentQuestionIndex + 1) {
        nextBtn.innerText = "Próxima Pergunta";
    } else {
        nextBtn.innerText = "Ver Resultado Final";
    }
}

// Finaliza o Quiz e exibe pontuação adaptativa
function showResult() {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    progressBar.style.width = "100%";
    
    correctAnswersSpan.innerText = score;
    totalQuestionsSpan.innerText = questions.length;

    // Mensagem baseada no desempenho
    if (score === questions.length) {
        resultMessage.innerText = "Parabéns! Você é um verdadeiro Guardião do Planeta! 🌍🌿";
    } else if (score >= questions.length * 0.6) {
        resultMessage.innerText = "Muito bom! Você tem ótimos hábitos sustentáveis, continue assim! 🌾";
    } else {
        resultMessage.innerText = "Que tal ler um pouco mais sobre o meio ambiente? Pequenas mudanças mudam o mundo! 💧";
    }
}

// Modificação na lógica do botão próximo para saber quando finalizar
nextBtn.onclick = () => {
    if (questions.length > currentQuestionIndex + 1) {
        currentQuestionIndex++;
        setNextQuestion();
    } else {
        showResult();
    }
};