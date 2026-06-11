       // Banco de dados das questões
       const questions = [
        {
            question: "Qual das práticas abaixo ajuda a economizar água na agricultura?",
            options: ["Irrigação por gotejamento", "Desmatamento das matas ciliares", "Irrigação por inundação", "Uso excessivo de químicos"],
            correct: 0,
            tip: "O gotejamento aplica a água direto na raiz, evitando desperdícios e a evaporação!"
        },
        {
            question: "O que caracteriza a agricultura sustentável?",
            options: ["Focar apenas no lucro imediato", "Suprir as necessidades atuais sem esgotar o futuro", "Abandonar o uso de qualquer tecnologia", "Produzir sem se preocupar com o solo"],
            correct: 1,
            tip: "Ela equilibra a produção de alimentos, o respeito à natureza e a viabilidade econômica."
        },
        {
            question: "Qual o benefício da rotação de culturas para o solo?",
            options: ["Deixar a terra mais seca", "Aumentar a proliferação de pragas", "Evitar o esgotamento de nutrientes", "Mudar apenas o visual do campo"],
            correct: 2,
            tip: "Alternar as espécies plantadas melhora a fertilidade da terra e quebra o ciclo de pragas naturalmente!"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    // Elementos HTML
    const startScreen = document.getElementById('start-screen');
    const questionScreen = document.getElementById('question-screen');
    const resultScreen = document.getElementById('result-screen');
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedbackElement = document.getElementById('feedback');
    const progressBar = document.getElementById('progresso');
    const scoreText = document.getElementById('score-text');
    const finalMessage = document.getElementById('final-message');

    // Eventos
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    });
    restartBtn.addEventListener('click', startQuiz);

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        questionScreen.classList.remove('hide');
        showQuestion();
    }

    function showQuestion() {
        resetState();
        let currentQuestion = questions[currentQuestionIndex];
        
        // Barra de progresso funcional
        let progressPercentage = (currentQuestionIndex / questions.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        questionText.innerText = currentQuestion.question;

        // Renderiza as alternativas
        currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.innerText = option;
            button.classList.add('btn', 'option-btn');
            button.addEventListener('click', () => selectOption(index, button));
            optionsContainer.appendChild(button);
        });
    }

    function resetState() {
        nextBtn.classList.add('hide');
        feedbackElement.classList.add('hide');
        feedbackElement.className = 'feedback-msg'; 
        while (optionsContainer.firstChild) {
            optionsContainer.removeChild(optionsContainer.firstChild);
        }
    }

    function selectOption(selectedIndex, selectedButton) {
        const currentQuestion = questions[currentQuestionIndex];
        const allButtons = optionsContainer.querySelectorAll('.option-btn');
        
        // Desabilita os outros botões após responder
        allButtons.forEach(btn => btn.disabled = true);

        if (selectedIndex === currentQuestion.correct) {
            score++;
            selectedButton.classList.add('correct');
            feedbackElement.innerText = "Correto! " + currentQuestion.tip;
            feedbackElement.classList.add('correct-msg');
        } else {
            selectedButton.classList.add('wrong');
            allButtons[currentQuestion.correct].classList.add('correct'); // Mostra a certa
            feedbackElement.innerText = "Incorreto. " + currentQuestion.tip;
            feedbackElement.classList.add('wrong-msg');
        }

        feedbackElement.classList.remove('hide');
        nextBtn.classList.remove('hide');
    }

    function showResults() {
        questionScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        progressBar.style.width = '100%';

        scoreText.innerText = `Você acertou ${score} de ${questions.length} perguntas.`;

        if (score === questions.length) {
            finalMessage.innerText = "Excelente! Você é um verdadeiro guardião da sustentabilidade no campo! 🌱🏆";
        } else if (score >= questions.length / 2) {
            finalMessage.innerText = "Muito bom! Você conhece bem as práticas sustentáveis! 🚜👍";
        } else {
            finalMessage.innerText = "Que tal tentar novamente para aprender ainda mais sobre o nosso planeta? 🌎✨";
        }
    }