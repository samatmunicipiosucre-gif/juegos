// Configuración del juego
const GAME_CONFIG = {
    totalQuestions: 15,
    timePerQuestion: 10,
    points: {
        easy: 100,
        medium: 200,
        hard: 300,
        explosion: -150
    }
};

// Preguntas del juego
const questions = [
    // Fáciles (mantenemos algunas)
    {
        question: "¿Quién construyó el arca?",
        answers: ["Noé", "Moisés", "Abraham", "David"],
        correct: 0,
        difficulty: "easy"
    },
    {
        question: "¿Cuántos días y noches llovió durante el diluvio?",
        answers: ["40", "7", "30", "100"],
        correct: 0,
        difficulty: "easy"
    },
    {
        question: "¿Quién fue arrojado al foso de los leones?",
        answers: ["Daniel", "David", "Jonás", "Pablo"],
        correct: 0,
        difficulty: "easy"
    },
    // Intermedias (expandidas)
    {
        question: "¿Cuántos libros tiene el Nuevo Testamento?",
        answers: ["27", "39", "66", "12"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál era el nombre original de Pablo?",
        answers: ["Saulo", "Simón", "Santiago", "Silas"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuántos años vagó el pueblo de Israel por el desierto?",
        answers: ["40", "7", "12", "70"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿En qué ciudad nació Jesús?",
        answers: ["Belén", "Nazaret", "Jerusalén", "Capernaum"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál fue el primer milagro de Jesús?",
        answers: ["Convertir agua en vino", "Multiplicar los panes", "Resucitar a Lázaro", "Calmar la tormenta"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién traicionó a Jesús por 30 piezas de plata?",
        answers: ["Judas Iscariote", "Pedro", "Tomás", "Juan"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuántos discípulos escogió Jesús?",
        answers: ["12", "10", "7", "15"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue el primer mártir cristiano?",
        answers: ["Esteban", "Santiago", "Pedro", "Pablo"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál era la profesión de Lucas?",
        answers: ["Médico", "Pescador", "Carpintero", "Recaudador"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue el primer rey de Israel?",
        answers: ["Saúl", "David", "Salomón", "Samuel"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuántos años tenía Jesús cuando comenzó su ministerio?",
        answers: ["30", "33", "25", "40"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Qué apóstol negó a Jesús tres veces?",
        answers: ["Pedro", "Juan", "Santiago", "Andrés"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál era el oficio de Pablo?",
        answers: ["Fabricante de tiendas", "Pescador", "Carpintero", "Escriba"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue llevado al cielo en un carro de fuego?",
        answers: ["Elías", "Enoc", "Moisés", "Ezequiel"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuántos años duró la construcción del templo de Salomón?",
        answers: ["7", "3", "10", "12"],
        correct: 0,
        difficulty: "medium"
    },
    // Difíciles (expandidas)
    {
        question: "¿Cuántos años vivió Matusalén?",
        answers: ["969", "777", "912", "950"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Noé?",
        answers: ["Lamec", "Enoc", "Set", "Matusalén"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre de la esposa de Abraham antes de ser llamada Sara?",
        answers: ["Sarai", "Agar", "Rebeca", "Raquel"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos hijos tuvo Jacob?",
        answers: ["12", "10", "7", "14"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿En qué monte recibió Moisés los Diez Mandamientos?",
        answers: ["Sinaí", "Horeb", "Carmelo", "Tabor"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál fue la tercera plaga de Egipto?",
        answers: ["Piojos", "Ranas", "Moscas", "Langostas"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años duró la construcción del arca de Noé?",
        answers: ["120", "100", "80", "150"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre del siervo de Abraham?",
        answers: ["Eliezer", "Ismael", "Lot", "Labán"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años vivió Abraham?",
        answers: ["175", "165", "180", "190"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Melquisedec según la Biblia?",
        answers: ["No se menciona", "Salem", "Noé", "Abraham"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos días estuvo Jonás en el vientre del gran pez?",
        answers: ["3", "7", "40", "1"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre de la suegra de Rut?",
        answers: ["Noemí", "Orfa", "Raquel", "María"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años tenía Isaac cuando Abraham lo ofreció en sacrificio?",
        answers: ["33", "12", "25", "40"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Juan el Bautista?",
        answers: ["Zacarías", "Eliseo", "José", "Joaquín"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre del ángel que visitó a María?",
        answers: ["Gabriel", "Miguel", "Rafael", "Uriel"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos libros escribió el apóstol Juan?",
        answers: ["5", "3", "4", "6"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál fue la última plaga de Egipto?",
        answers: ["Muerte de los primogénitos", "Tinieblas", "Granizo", "Langostas"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años reinó el rey David?",
        answers: ["40", "33", "45", "37"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Set?",
        answers: ["Adán", "Caín", "Abel", "Enoc"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años vivió José?",
        answers: ["110", "120", "100", "130"],
        correct: 0,
        difficulty: "hard"
    },
    // Nuevas preguntas intermedias
    {
        question: "¿Cuántos capítulos tiene el libro de Salmos?",
        answers: ["150", "100", "120", "180"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién escribió la mayoría de los Salmos?",
        answers: ["David", "Salomón", "Moisés", "Asaf"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál era el nombre de la esposa de Isaac?",
        answers: ["Rebeca", "Raquel", "Lea", "Sara"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue el primer profeta de Israel?",
        answers: ["Samuel", "Elías", "Isaías", "Natán"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál fue el primer milagro de Eliseo?",
        answers: ["Dividir el Jordán", "Resucitar un niño", "Purificar el agua", "Multiplicar el aceite"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue el padre de Salomón?",
        answers: ["David", "Saúl", "Jonatán", "Absalón"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuántos años reinó Salomón?",
        answers: ["40", "33", "25", "50"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue el último juez de Israel?",
        answers: ["Samuel", "Sansón", "Gedeón", "Débora"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Cuál era el nombre de la madre de Samuel?",
        answers: ["Ana", "María", "Raquel", "Rut"],
        correct: 0,
        difficulty: "medium"
    },
    {
        question: "¿Quién fue el primer mártir del Antiguo Testamento?",
        answers: ["Abel", "Set", "Enoc", "Noé"],
        correct: 0,
        difficulty: "medium"
    },
    // Nuevas preguntas difíciles
    {
        question: "¿Cuántos años vivió Adán?",
        answers: ["930", "912", "950", "969"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre de la esposa de Moisés?",
        answers: ["Séfora", "Miriam", "Jocabed", "María"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años vivió Sara?",
        answers: ["127", "120", "110", "140"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Nimrod?",
        answers: ["Cus", "Cam", "Jafet", "Sem"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años tenía Abraham cuando nació Isaac?",
        answers: ["100", "75", "86", "99"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre del rey de Salem que bendijo a Abraham?",
        answers: ["Melquisedec", "Abimelec", "Amrafel", "Quedorlaomer"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años vivió Jacob?",
        answers: ["147", "120", "175", "180"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Balaam?",
        answers: ["Beor", "Petor", "Zipor", "Zuar"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años duró la hambruna en Egipto?",
        answers: ["7", "3", "10", "12"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre del suegro de Moisés?",
        answers: ["Jetro", "Hobab", "Reuel", "Ragüel"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años tenía Moisés cuando murió?",
        answers: ["120", "110", "100", "130"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Quién fue el padre de Goliat?",
        answers: ["No se menciona", "Anac", "Arba", "Talmai"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos dedos tenía el gigante de Gat en cada mano y pie?",
        answers: ["6", "5", "7", "4"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años reinó Saúl sobre Israel?",
        answers: ["40", "33", "20", "42"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuál era el nombre de la madre de Salomón?",
        answers: ["Betsabé", "Abigail", "Maaca", "Haguit"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos proverbios escribió Salomón?",
        answers: ["3000", "1000", "2000", "5000"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos cantares compuso Salomón?",
        answers: ["1005", "3000", "2000", "1000"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años tenía David cuando comenzó a reinar en Hebrón?",
        answers: ["30", "25", "35", "40"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años reinó David en Jerusalén?",
        answers: ["33", "40", "30", "37"],
        correct: 0,
        difficulty: "hard"
    },
    {
        question: "¿Cuántos años vivió Ismael?",
        answers: ["137", "120", "175", "180"],
        correct: 0,
        difficulty: "hard"
    }
];

// Variables del juego
let currentUser = null;
let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = GAME_CONFIG.timePerQuestion;
let correctAnswers = 0;
let explosions = 0;
let gameStarted = false;

// Función para marcar juego como abandonado
function marcarJuegoAbandonado() {
    if (gameStarted && currentQuestion < GAME_CONFIG.totalQuestions) {
        localStorage.setItem('juego_abandonado_' + currentUser.id, JSON.stringify({
            tipo: 'pregunta-explosiva',
            timestamp: new Date().getTime()
        }));
    }
}

// Función para verificar si el usuario abandonó un juego
async function verificarAbandonoJuego() {
    const abandonoData = localStorage.getItem('juego_abandonado_' + currentUser.id);
    if (abandonoData) {
        const abandono = JSON.parse(abandonoData);
        if (abandono.tipo === 'pregunta-explosiva') {
            // Registrar puntuación negativa por abandono
            try {
                await fetch('/api/score', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        userId: currentUser.id,
                        score: -500, // Penalización por abandono
                        gameType: 'pregunta-explosiva'
                    })
                });
                
                // Mostrar modal de penalización
                const penalizacionModal = new bootstrap.Modal(document.getElementById('penalizacionModal'));
                penalizacionModal.show();
                
                // Limpiar el registro de abandono
                localStorage.removeItem('juego_abandonado_' + currentUser.id);
                
                // Redirigir al inicio después de mostrar el modal
                document.getElementById('penalizacionModal').addEventListener('hidden.bs.modal', () => {
                    window.location.href = 'index.html';
                });
                
                return true;
            } catch (error) {
                console.error('Error al registrar penalización:', error);
            }
        }
    }
    return false;
}

// Elementos del DOM
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const resultScreen = document.getElementById('resultScreen');
const startButton = document.getElementById('startButton');
const questionText = document.getElementById('questionText');
const answersContainer = document.getElementById('answersContainer');
const timerDisplay = document.getElementById('timer');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const scoreDisplay = document.getElementById('score');
const finalScoreDisplay = document.getElementById('finalScore');
const correctAnswersDisplay = document.getElementById('correctAnswers');
const explosionsDisplay = document.getElementById('explosions');
const playAgainButton = document.getElementById('playAgainButton');
const homeButton = document.getElementById('homeButton');
const bombImage = document.getElementById('bombImage');

// Prevenir cierre de ventana durante el juego
window.addEventListener('beforeunload', (e) => {
    if (gameStarted && currentQuestion < GAME_CONFIG.totalQuestions) {
        marcarJuegoAbandonado();
        e.preventDefault();
        e.returnValue = '¡El juego está en progreso! Si sales ahora, serás penalizado con -500 puntos.';
        return e.returnValue;
    }
});

// Prevenir cierre con Alt+F4 o similares
window.addEventListener('keydown', (e) => {
    if (gameStarted && currentQuestion < GAME_CONFIG.totalQuestions) {
        if (e.key === 'F4' && e.altKey) {
            e.preventDefault();
            mostrarAlertaNoSalir();
            return false;
        }
    }
});

// Inicializar GSAP
gsap.config({
    nullTargetWarn: false
});

// Función para mezclar array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Función para cargar el usuario desde localStorage
function loadUserFromLocalStorage() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
}

// Función para actualizar el nombre de usuario en la UI
function updateUsername() {
    const usernameElement = document.getElementById('username');
    if (usernameElement && currentUser) {
        usernameElement.textContent = currentUser.username;
    }
}

// Función para verificar si el usuario ya jugó
async function checkIfUserPlayed() {
    try {
        const response = await fetch(`/api/user-played/${currentUser.id}/pregunta-explosiva`);
        const data = await response.json();
        
        if (data.hasPlayed) {
            // Mostrar el modal informativo
            const oneAttemptModal = new bootstrap.Modal(document.getElementById('oneAttemptModal'));
            oneAttemptModal.show();
            
            // Redirigir al inicio después de cerrar el modal
            document.getElementById('oneAttemptModal').addEventListener('hidden.bs.modal', () => {
                window.location.href = 'index.html';
            });
            
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al verificar el estado del juego. Por favor, intenta más tarde.', true);
        return false;
    }
}

// Modificar la función startGame para verificar abandonos
async function startGame() {
    // Verificar si el usuario abandonó un juego anterior
    const abandonoPrevio = await verificarAbandonoJuego();
    if (abandonoPrevio) {
        return;
    }

    // Verificar si el usuario ya jugó
    const hasPlayed = await checkIfUserPlayed();
    if (hasPlayed) {
        return;
    }

    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    explosions = 0;
    gameStarted = true;
    
    // Prevenir que el usuario salga del juego
    window.onbeforeunload = function() {
        if (gameStarted && currentQuestion < GAME_CONFIG.totalQuestions) {
            return "¡El juego está en progreso! Si sales ahora, perderás tu progreso.";
        }
    };

    // Bloquear navegación hacia atrás
    history.pushState(null, null, location.href);
    window.onpopstate = function(event) {
        if (gameStarted && currentQuestion < GAME_CONFIG.totalQuestions) {
            history.pushState(null, null, location.href);
            mostrarAlertaNoSalir();
        }
    };
    
    // Mezclar preguntas
    shuffleArray(questions);
    
    // Mostrar pantalla de juego
    startScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    resultScreen.style.display = 'none';
    
    // Mostrar primera pregunta
    showQuestion();
}

// Función para mostrar alerta de no salir
function mostrarAlertaNoSalir() {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed top-50 start-50 translate-middle';
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle me-2"></i>
        <strong>¡No puedes salir!</strong> Debes completar el juego antes de poder salir.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);

    // Remover la alerta después de 3 segundos
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Función para mostrar pregunta
function showQuestion() {
    if (currentQuestion >= GAME_CONFIG.totalQuestions) {
        endGame();
        return;
    }

    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    
    // Mostrar dificultad
    const difficultyBadge = document.getElementById('difficultyBadge');
    const difficultyText = document.getElementById('difficultyText');
    
    // Remover clases anteriores
    difficultyBadge.classList.remove('easy', 'medium', 'hard');
    
    // Agregar clase y texto según dificultad
    difficultyBadge.classList.add(question.difficulty);
    const difficultyLabels = {
        easy: 'Fácil',
        medium: 'Intermedio',
        hard: 'Difícil'
    };
    difficultyText.textContent = `Nivel: ${difficultyLabels[question.difficulty]}`;
    
    // Mezclar respuestas
    const answers = [...question.answers];
    const correctAnswer = answers[question.correct];
    shuffleArray(answers);
    question.correct = answers.indexOf(correctAnswer);
    
    // Crear botones de respuesta
    answersContainer.innerHTML = answers.map((answer, index) => `
        <button class="answer-button" onclick="checkAnswer(${index})">
            ${answer}
        </button>
    `).join('');
    
    // Actualizar progreso
    const progress = ((currentQuestion + 1) / GAME_CONFIG.totalQuestions) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `Pregunta ${currentQuestion + 1}/${GAME_CONFIG.totalQuestions}`;
    
    // Iniciar temporizador
    startTimer();
}

// Función para iniciar temporizador
function startTimer() {
    timeLeft = GAME_CONFIG.timePerQuestion;
    updateTimerDisplay();
    
    const bombContainer = document.querySelector('.bomb-container');
    bombContainer.classList.remove('urgent');
    
    // Iniciar cuenta regresiva
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 3) {
            // Efecto de urgencia
            bombContainer.classList.add('urgent');
        }
        
        if (timeLeft <= 0) {
            explode();
        }
    }, 1000);
}

// Función para actualizar display del temporizador
function updateTimerDisplay() {
    timerDisplay.textContent = timeLeft;
}

// Función para verificar respuesta
function checkAnswer(answerIndex) {
    clearInterval(timer);
    
    const question = questions[currentQuestion];
    const buttons = document.querySelectorAll('.answer-button');
    
    // Deshabilitar botones
    buttons.forEach(button => button.disabled = true);
    
    // Mostrar respuesta correcta e incorrecta
    buttons[question.correct].classList.add('answer-correct');
    if (answerIndex !== question.correct) {
        buttons[answerIndex].classList.add('answer-incorrect');
    }
    
    // Actualizar puntuación
    if (answerIndex === question.correct) {
        const points = GAME_CONFIG.points[question.difficulty];
        score += points;
        correctAnswers++;
        
        // Animación de puntos
        gsap.to(scoreDisplay, {
            scale: 1.2,
            duration: 0.2,
            yoyo: true,
            repeat: 1
        });
    }
    
    scoreDisplay.textContent = score;
    
    // Pasar a la siguiente pregunta después de un delay
    setTimeout(() => {
        currentQuestion++;
        showQuestion();
    }, 1500);
}

// Función para explosión
function explode() {
    clearInterval(timer);
    const bombContainer = document.querySelector('.bomb-container');
    bombContainer.classList.remove('urgent');
    
    // Restar puntos
    score += GAME_CONFIG.points.explosion;
    explosions++;
    scoreDisplay.textContent = score;
    
    // Mostrar modal de explosión
    const explosionModal = new bootstrap.Modal(document.getElementById('explosionModal'));
    explosionModal.show();
    
    // Cerrar modal y continuar después de 2 segundos
    setTimeout(() => {
        explosionModal.hide();
        currentQuestion++;
        showQuestion();
    }, 2000);
}

// Función para terminar el juego
function endGame() {
    gameScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    
    // Permitir que el usuario salga después de terminar
    window.onbeforeunload = null;
    window.onpopstate = null;
    gameStarted = false;
    
    // Actualizar pantalla de resultados
    finalScoreDisplay.textContent = score;
    correctAnswersDisplay.textContent = correctAnswers;
    explosionsDisplay.textContent = explosions;
    
    // Guardar puntuación si el usuario está logueado
    if (currentUser) {
        saveScore(score);
    }

    // Ocultar el botón de jugar de nuevo
    playAgainButton.style.display = 'none';
}

// Función para guardar puntuación
async function saveScore(score) {
    if (!currentUser) {
        console.error('No hay usuario logueado');
        return;
    }

    try {
        const response = await fetch('/api/score', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: currentUser.id,
                score: score,
                gameType: 'pregunta-explosiva'
            })
        });
        
        if (!response.ok) {
            throw new Error('Error al guardar puntuación');
        }

        const data = await response.json();
        console.log('Puntuación guardada:', data);
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al guardar puntuación', true);
    }
}

// Función para mostrar alertas
function showAlert(message, isError = false) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${isError ? 'danger' : 'success'} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);

    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Event Listeners
startButton.addEventListener('click', startGame);
playAgainButton.addEventListener('click', startGame);
homeButton.addEventListener('click', () => window.location.href = 'index.html');

// Verificar si hay usuario logueado
document.addEventListener('DOMContentLoaded', () => {
    loadUserFromLocalStorage();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    updateUsername();
}); 