// Verificar si hay un usuario logueado
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'index.html';
}

// Función para marcar juego como abandonado
function marcarJuegoAbandonado() {
    if (juegoIniciado && versiculoActual < versiculos.length) {
        localStorage.setItem('juego_abandonado_' + currentUser.id, JSON.stringify({
            tipo: 'versiculo-secreto',
            timestamp: new Date().getTime()
        }));
    }
}

// Función para verificar si el usuario abandonó un juego
async function verificarAbandonoJuego() {
    const abandonoData = localStorage.getItem('juego_abandonado_' + currentUser.id);
    if (abandonoData) {
        const abandono = JSON.parse(abandonoData);
        if (abandono.tipo === 'versiculo-secreto') {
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
                        gameType: 'versiculo-secreto'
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

// Mostrar el nombre del usuario
document.getElementById('userDisplay').textContent = currentUser.username;

// Prevenir cierre de ventana durante el juego
window.addEventListener('beforeunload', (e) => {
    if (juegoIniciado && versiculoActual < versiculos.length) {
        marcarJuegoAbandonado();
        e.preventDefault();
        e.returnValue = '¡El juego está en progreso! Si sales ahora, serás penalizado con -500 puntos.';
        return e.returnValue;
    }
});

// Prevenir cierre con Alt+F4 o similares
window.addEventListener('keydown', (e) => {
    if (juegoIniciado && versiculoActual < versiculos.length) {
        if (e.key === 'F4' && e.altKey) {
            e.preventDefault();
            mostrarAlertaNoSalir();
            return false;
        }
    }
});

// Base de datos de versículos
const todosVersiculos = [
    // NIVEL MEDIO
    {
        texto: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
        referencia: "Juan 3:16",
        palabrasOcultas: ["amó", "Hijo", "cree", "vida", "eterna"],
        dificultad: "medio"
    },
    {
        texto: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
        referencia: "Mateo 6:33",
        palabrasOcultas: ["reino", "justicia", "todas", "serán"],
        dificultad: "medio"
    },
    {
        texto: "El Señor es mi pastor, nada me faltará.",
        referencia: "Salmos 23:1",
        palabrasOcultas: ["Señor", "pastor", "nada"],
        dificultad: "medio"
    },
    {
        texto: "Todo lo puedo en Cristo que me fortalece.",
        referencia: "Filipenses 4:13",
        palabrasOcultas: ["puedo", "Cristo", "fortalece"],
        dificultad: "medio"
    },
    {
        texto: "En el principio creó Dios los cielos y la tierra.",
        referencia: "Génesis 1:1",
        palabrasOcultas: ["principio", "creó", "cielos", "tierra"],
        dificultad: "medio"
    },
    {
        texto: "El amor es paciente, es bondadoso; el amor no es envidioso ni jactancioso ni orgulloso.",
        referencia: "1 Corintios 13:4",
        palabrasOcultas: ["paciente", "bondadoso", "envidioso", "orgulloso"],
        dificultad: "medio"
    },
    {
        texto: "Confía en el Señor con todo tu corazón, y no te apoyes en tu propia prudencia.",
        referencia: "Proverbios 3:5",
        palabrasOcultas: ["Confía", "corazón", "apoyes", "prudencia"],
        dificultad: "medio"
    },
    {
        texto: "Y conocerán la verdad, y la verdad los hará libres.",
        referencia: "Juan 8:32",
        palabrasOcultas: ["conocerán", "verdad", "hará", "libres"],
        dificultad: "medio"
    },
    {
        texto: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.",
        referencia: "Salmos 91:1",
        palabrasOcultas: ["habita", "abrigo", "morará", "sombra"],
        dificultad: "medio"
    },
    {
        texto: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino.",
        referencia: "Salmos 119:105",
        palabrasOcultas: ["Lámpara", "palabra", "lumbrera", "camino"],
        dificultad: "medio"
    },
    // Continúan más versículos de nivel medio...
    {
        texto: "Jehová es mi luz y mi salvación; ¿de quién temeré?",
        referencia: "Salmos 27:1",
        palabrasOcultas: ["luz", "salvación", "temeré"],
        dificultad: "medio"
    },
    {
        texto: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos.",
        referencia: "Deuteronomio 31:6",
        palabrasOcultas: ["Esforzaos", "ánimo", "temáis", "miedo"],
        dificultad: "medio"
    },
    {
        texto: "Mas a Dios gracias, que nos da la victoria por medio de nuestro Señor Jesucristo.",
        referencia: "1 Corintios 15:57",
        palabrasOcultas: ["gracias", "victoria", "Señor", "Jesucristo"],
        dificultad: "medio"
    },
    {
        texto: "Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y pensamientos en Cristo Jesús.",
        referencia: "Filipenses 4:7",
        palabrasOcultas: ["paz", "sobrepasa", "guardará", "pensamientos"],
        dificultad: "medio"
    },
    {
        texto: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal.",
        referencia: "Jeremías 29:11",
        palabrasOcultas: ["pensamientos", "tengo", "paz", "mal"],
        dificultad: "medio"
    },
    // NIVEL DIFÍCIL
    {
        texto: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
        referencia: "Josué 1:9",
        palabrasOcultas: ["esfuerces", "valiente", "temas", "desmayes", "Jehová", "contigo"],
        dificultad: "difícil"
    },
    {
        texto: "Por tanto, nosotros todos, mirando a cara descubierta como en un espejo la gloria del Señor, somos transformados de gloria en gloria en la misma imagen.",
        referencia: "2 Corintios 3:18",
        palabrasOcultas: ["descubierta", "espejo", "gloria", "transformados", "imagen", "misma"],
        dificultad: "difícil"
    },
    {
        texto: "Porque las cosas invisibles de él, su eterno poder y deidad, se hacen claramente visibles desde la creación del mundo, siendo entendidas por medio de las cosas hechas.",
        referencia: "Romanos 1:20",
        palabrasOcultas: ["invisibles", "eterno", "deidad", "visibles", "creación", "entendidas"],
        dificultad: "difícil"
    },
    {
        texto: "Así que, hermanos míos amados, estad firmes y constantes, creciendo en la obra del Señor siempre, sabiendo que vuestro trabajo en el Señor no es en vano.",
        referencia: "1 Corintios 15:58",
        palabrasOcultas: ["firmes", "constantes", "creciendo", "obra", "trabajo", "vano"],
        dificultad: "difícil"
    },
    {
        texto: "Y manifiestas son las obras de la carne, que son: adulterio, fornicación, inmundicia, lascivia, idolatría, hechicerías, enemistades, pleitos.",
        referencia: "Gálatas 5:19-20",
        palabrasOcultas: ["manifiestas", "obras", "carne", "adulterio", "fornicación", "inmundicia"],
        dificultad: "difícil"
    },
    {
        texto: "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley.",
        referencia: "Gálatas 5:22-23",
        palabrasOcultas: ["fruto", "Espíritu", "paciencia", "benignidad", "mansedumbre", "templanza"],
        dificultad: "difícil"
    },
    {
        texto: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.",
        referencia: "2 Timoteo 1:7",
        palabrasOcultas: ["espíritu", "cobardía", "poder", "amor", "dominio", "propio"],
        dificultad: "difícil"
    },
    {
        texto: "Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo.",
        referencia: "Efesios 6:11",
        palabrasOcultas: ["Vestíos", "armadura", "firmes", "asechanzas", "diablo"],
        dificultad: "difícil"
    },
    {
        texto: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.",
        referencia: "Romanos 8:28",
        palabrasOcultas: ["sabemos", "aman", "ayudan", "propósito", "llamados", "conforme"],
        dificultad: "difícil"
    },
    {
        texto: "Porque todo aquel que invocare el nombre del Señor, será salvo. ¿Cómo, pues, invocarán a aquel en el cual no han creído?",
        referencia: "Romanos 10:13-14",
        palabrasOcultas: ["invocare", "nombre", "salvo", "invocarán", "creído", "aquel"],
        dificultad: "difícil"
    },
    // NIVEL MEDIO
    {
        texto: "Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras.",
        referencia: "Mateo 5:16",
        palabrasOcultas: ["alumbre", "luz", "vean", "obras"],
        dificultad: "medio"
    },
    {
        texto: "Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre sino por mí.",
        referencia: "Juan 14:6",
        palabrasOcultas: ["camino", "verdad", "vida", "Padre"],
        dificultad: "medio"
    },
    {
        texto: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios.",
        referencia: "Isaías 41:10",
        palabrasOcultas: ["temas", "contigo", "desmayes", "Dios"],
        dificultad: "medio"
    },
    {
        texto: "Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores.",
        referencia: "Salmos 1:1",
        palabrasOcultas: ["Bienaventurado", "anduvo", "consejo", "pecadores"],
        dificultad: "medio"
    },
    {
        texto: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.",
        referencia: "Mateo 11:28",
        palabrasOcultas: ["Venid", "trabajados", "cargados", "descansar"],
        dificultad: "medio"
    },
    {
        texto: "El ladrón no viene sino para hurtar y matar y destruir; yo he venido para que tengan vida.",
        referencia: "Juan 10:10",
        palabrasOcultas: ["ladrón", "hurtar", "destruir", "vida"],
        dificultad: "medio"
    },
    {
        texto: "Fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir.",
        referencia: "1 Corintios 10:13",
        palabrasOcultas: ["Fiel", "dejará", "tentados", "resistir"],
        dificultad: "medio"
    },
    {
        texto: "Mas él herido fue por nuestras rebeliones, molido por nuestros pecados.",
        referencia: "Isaías 53:5",
        palabrasOcultas: ["herido", "rebeliones", "molido", "pecados"],
        dificultad: "medio"
    },
    {
        texto: "Porque la paga del pecado es muerte, mas la dádiva de Dios es vida eterna.",
        referencia: "Romanos 6:23",
        palabrasOcultas: ["paga", "pecado", "dádiva", "eterna"],
        dificultad: "medio"
    },
    // NIVEL DIFÍCIL
    {
        texto: "Porque la palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos; y penetra hasta partir el alma y el espíritu.",
        referencia: "Hebreos 4:12",
        palabrasOcultas: ["palabra", "viva", "eficaz", "cortante", "penetra", "espíritu"],
        dificultad: "difícil"
    },
    {
        texto: "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.",
        referencia: "Apocalipsis 3:20",
        palabrasOcultas: ["puerta", "llamo", "abre", "entraré", "cenaré", "conmigo"],
        dificultad: "difícil"
    },
    {
        texto: "Sed sobrios, y velad; porque vuestro adversario el diablo, como león rugiente, anda alrededor buscando a quien devorar.",
        referencia: "1 Pedro 5:8",
        palabrasOcultas: ["sobrios", "velad", "adversario", "rugiente", "alrededor", "devorar"],
        dificultad: "difícil"
    },
    {
        texto: "Porque somos hechura suya, creados en Cristo Jesús para buenas obras, las cuales Dios preparó de antemano.",
        referencia: "Efesios 2:10",
        palabrasOcultas: ["hechura", "creados", "Cristo", "obras", "preparó", "antemano"],
        dificultad: "difícil"
    },
    {
        texto: "Y sobre todas estas cosas vestíos de amor, que es el vínculo perfecto de la unidad.",
        referencia: "Colosenses 3:14",
        palabrasOcultas: ["vestíos", "amor", "vínculo", "perfecto", "unidad"],
        dificultad: "difícil"
    },
    // NIVEL MEDIO
    {
        texto: "Jehová es mi fortaleza y mi escudo; en él confió mi corazón, y fui ayudado.",
        referencia: "Salmos 28:7",
        palabrasOcultas: ["fortaleza", "escudo", "confió", "ayudado"],
        dificultad: "medio"
    },
    {
        texto: "Porque donde está vuestro tesoro, allí estará también vuestro corazón.",
        referencia: "Mateo 6:21",
        palabrasOcultas: ["donde", "tesoro", "estará", "corazón"],
        dificultad: "medio"
    },
    {
        texto: "El que encubre sus pecados no prosperará; mas el que los confiesa y se aparta alcanzará misericordia.",
        referencia: "Proverbios 28:13",
        palabrasOcultas: ["encubre", "prosperará", "confiesa", "misericordia"],
        dificultad: "medio"
    },
    {
        texto: "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él.",
        referencia: "Proverbios 22:6",
        palabrasOcultas: ["Instruye", "niño", "viejo", "apartará"],
        dificultad: "medio"
    },
    {
        texto: "Mejor es un día en tus atrios que mil fuera de ellos.",
        referencia: "Salmos 84:10",
        palabrasOcultas: ["Mejor", "día", "atrios", "mil"],
        dificultad: "medio"
    },
    // NIVEL DIFÍCIL
    {
        texto: "Examinadlo todo; retened lo bueno. Absteneos de toda especie de mal.",
        referencia: "1 Tesalonicenses 5:21-22",
        palabrasOcultas: ["Examinadlo", "retened", "bueno", "Absteneos", "especie", "mal"],
        dificultad: "difícil"
    },
    {
        texto: "Y conoceréis la verdad, y la verdad os hará libres. Si el Hijo os libertare, seréis verdaderamente libres.",
        referencia: "Juan 8:32,36",
        palabrasOcultas: ["conoceréis", "verdad", "hará", "Hijo", "libertare", "verdaderamente"],
        dificultad: "difícil"
    },
    {
        texto: "Porque todo lo que es nacido de Dios vence al mundo; y esta es la victoria que ha vencido al mundo, nuestra fe.",
        referencia: "1 Juan 5:4",
        palabrasOcultas: ["nacido", "vence", "mundo", "victoria", "vencido", "fe"],
        dificultad: "difícil"
    },
    {
        texto: "Por tanto, si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.",
        referencia: "2 Corintios 5:17",
        palabrasOcultas: ["Cristo", "nueva", "criatura", "viejas", "pasaron", "nuevas"],
        dificultad: "difícil"
    },
    {
        texto: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
        referencia: "Juan 3:16",
        palabrasOcultas: ["amó", "Hijo", "unigénito", "cree", "pierda", "eterna"],
        dificultad: "difícil"
    },
    // Continuaré con más versículos en el siguiente bloque...
];

// Seleccionar 10 versículos aleatorios
const versiculos = todosVersiculos
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

let versiculoActual = 0;
let puntuacion = 0;
let palabrasColocadas = new Map();
let temporizador = null;
let tiempoRestante = 30;
let juegoIniciado = false;

// Variables para estadísticas
let versiculosCorrectos = 0;
let versiculosIncorrectos = 0;

// Variables para el manejo táctil
let draggedWord = null;
let touchStartX = 0;
let touchStartY = 0;
let isDragging = false;
let draggedElement = null;
let placeholder = null;

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Mostrar el modal de instrucciones al inicio
    const instructionsModal = new bootstrap.Modal(document.getElementById('instructionsModal'));
    instructionsModal.show();

    // Configurar el botón de inicio
    const startButton = document.getElementById('startButton');
    if (startButton) {
        startButton.addEventListener('click', iniciarJuego);
    }
});

// Modificar la función iniciarJuego
async function iniciarJuego() {
    // Verificar si el usuario abandonó un juego anterior
    const abandonoPrevio = await verificarAbandonoJuego();
    if (abandonoPrevio) {
        return;
    }
    
    // Ocultar pantalla de inicio y mostrar pantalla de juego
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('gameScreen').style.display = 'block';
    
    juegoIniciado = true;
    
    // Prevenir que el usuario salga del juego
    window.onbeforeunload = function() {
        if (juegoIniciado && versiculoActual < versiculos.length) {
            marcarJuegoAbandonado();
            return "¡El juego está en progreso! Si sales ahora, serás penalizado con -500 puntos.";
        }
    };

    // Bloquear navegación hacia atrás
    history.pushState(null, null, location.href);
    window.onpopstate = function(event) {
        if (juegoIniciado && versiculoActual < versiculos.length) {
            history.pushState(null, null, location.href);
            mostrarAlertaNoSalir();
        }
    };
    
    cargarVersiculo();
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

// Función para iniciar el temporizador
function iniciarTemporizador() {
    if (!juegoIniciado) return;
    
    tiempoRestante = 30;
    actualizarTemporizador();
    
    if (temporizador) clearInterval(temporizador);
    
    temporizador = setInterval(() => {
        tiempoRestante--;
        actualizarTemporizador();
        
        if (tiempoRestante <= 3) {
            // Efecto de urgencia
            const timerElement = document.getElementById('timer');
            timerElement.classList.add('text-danger', 'fw-bold');
        }
        
        if (tiempoRestante <= 0) {
            clearInterval(temporizador);
            tiempoAgotado();
        }
    }, 1000);
}

// Función para actualizar el temporizador en la UI
function actualizarTemporizador() {
    const timerElement = document.getElementById('timer');
    timerElement.textContent = tiempoRestante;
    
    // Cambiar color según el tiempo restante
    if (tiempoRestante <= 10) {
        timerElement.classList.add('text-danger');
    } else {
        timerElement.classList.remove('text-danger');
    }
}

// Función para manejar el inicio del toque
function handleTouchStart(e) {
    const touch = e.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    draggedWord = e.target;
    isDragging = true;

    // Crear y configurar el elemento que se arrastra
    draggedElement = draggedWord.cloneNode(true);
    draggedElement.style.position = 'fixed';
    draggedElement.style.zIndex = '1000';
    draggedElement.style.opacity = '0.8';
    draggedElement.style.pointerEvents = 'none';
    document.body.appendChild(draggedElement);

    // Crear y configurar el placeholder
    placeholder = document.createElement('div');
    placeholder.className = 'draggable-word placeholder';
    placeholder.style.opacity = '0.3';
    draggedWord.parentNode.insertBefore(placeholder, draggedWord);
    draggedWord.style.display = 'none';

    // Posicionar el elemento arrastrado
    updateDraggedElementPosition(touch.clientX, touch.clientY);
}

// Función para actualizar la posición del elemento arrastrado
function updateDraggedElementPosition(x, y) {
    if (draggedElement) {
        const rect = draggedElement.getBoundingClientRect();
        draggedElement.style.left = (x - rect.width / 2) + 'px';
        draggedElement.style.top = (y - rect.height / 2) + 'px';
    }
}

// Función para manejar el movimiento del toque
function handleTouchMove(e) {
    if (!isDragging) return;
    e.preventDefault();

    const touch = e.touches[0];
    updateDraggedElementPosition(touch.clientX, touch.clientY);

    // Encontrar el espacio en blanco más cercano
    const blankSpaces = document.querySelectorAll('.blank-space:not(.filled)');
    let closestSpace = null;
    let minDistance = Infinity;

    blankSpaces.forEach(space => {
        const rect = space.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.hypot(
            centerX - touch.clientX,
            centerY - touch.clientY
        );

        if (distance < minDistance) {
            minDistance = distance;
            closestSpace = space;
        }
    });

    // Resaltar el espacio más cercano si está lo suficientemente cerca
    blankSpaces.forEach(space => space.classList.remove('drag-over'));
    if (closestSpace && minDistance < 50) {
        closestSpace.classList.add('drag-over');
    }
}

// Función para manejar el fin del toque
function handleTouchEnd(e) {
    if (!isDragging) return;
    isDragging = false;

    // Encontrar el espacio en blanco más cercano
    const touch = e.changedTouches[0];
    const blankSpaces = document.querySelectorAll('.blank-space:not(.filled)');
    let closestSpace = null;
    let minDistance = Infinity;

    blankSpaces.forEach(space => {
        const rect = space.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.hypot(
            centerX - touch.clientX,
            centerY - touch.clientY
        );

        if (distance < minDistance) {
            minDistance = distance;
            closestSpace = space;
        }
    });

    // Limpiar elementos visuales
    if (draggedElement) {
        draggedElement.remove();
        draggedElement = null;
    }
    if (placeholder) {
        placeholder.remove();
        placeholder = null;
    }
    blankSpaces.forEach(space => space.classList.remove('drag-over'));

    // Si encontramos un espacio cercano, colocar la palabra
    if (closestSpace && minDistance < 50) {
        const index = closestSpace.dataset.index;
        palabrasColocadas.set(parseInt(index), draggedWord.textContent);
        closestSpace.textContent = draggedWord.textContent;
        closestSpace.classList.add('filled');
        draggedWord.remove();
    } else {
        // Si no se encontró un espacio, devolver la palabra al banco
        draggedWord.style.display = 'block';
    }

    draggedWord = null;
}

// Función para cargar un nuevo versículo
function cargarVersiculo() {
    if (versiculoActual >= versiculos.length) {
        finalizarJuego();
        return;
    }

    const versiculo = versiculos[versiculoActual];
    let textoHTML = versiculo.texto;
    
    // Reemplazar palabras ocultas con espacios en blanco
    versiculo.palabrasOcultas.forEach((palabra, index) => {
        textoHTML = textoHTML.replace(palabra, `<span class="blank-space" data-index="${index}"></span>`);
    });

    document.getElementById('verseDisplay').innerHTML = textoHTML + 
        `<br><small class="text-muted mt-2 d-block">${versiculo.referencia}</small>`;

    // Crear banco de palabras
    const wordBank = document.getElementById('wordBank');
    wordBank.innerHTML = '';
    
    // Mezclar palabras
    const palabrasMezcladas = [...versiculo.palabrasOcultas].sort(() => Math.random() - 0.5);
    
    palabrasMezcladas.forEach(palabra => {
        const wordElement = document.createElement('div');
        wordElement.className = 'draggable-word';
        wordElement.draggable = true;
        wordElement.textContent = palabra;

        // Agregar eventos táctiles
        wordElement.addEventListener('touchstart', handleTouchStart, { passive: false });
        wordElement.addEventListener('touchmove', handleTouchMove, { passive: false });
        wordElement.addEventListener('touchend', handleTouchEnd);

        // Mantener eventos de mouse para dispositivos no táctiles
        wordElement.addEventListener('dragstart', dragStart);
        wordElement.addEventListener('dragend', dragEnd);
        
        wordBank.appendChild(wordElement);
    });

    // Configurar espacios en blanco
    document.querySelectorAll('.blank-space').forEach(space => {
        space.addEventListener('dragover', dragOver);
        space.addEventListener('drop', drop);
        space.addEventListener('click', quitarPalabra);
    });

    palabrasColocadas = new Map();
    
    document.getElementById('nextButton').style.display = 'none';
    document.getElementById('checkButton').style.display = 'inline-block';

    iniciarTemporizador();
}

// Función para quitar una palabra colocada
function quitarPalabra(e) {
    const blankSpace = e.target;
    if (blankSpace.classList.contains('filled')) {
        const palabra = blankSpace.textContent;
        
        // Crear nueva palabra en el banco
        const wordElement = document.createElement('div');
        wordElement.className = 'draggable-word';
        wordElement.draggable = true;
        wordElement.textContent = palabra;
        wordElement.addEventListener('dragstart', dragStart);
        wordElement.addEventListener('dragend', dragEnd);
        document.getElementById('wordBank').appendChild(wordElement);
        
        // Limpiar el espacio
        blankSpace.textContent = '';
        blankSpace.classList.remove('filled', 'error');
        palabrasColocadas.delete(parseInt(blankSpace.dataset.index));
    }
}

// Funciones de arrastrar y soltar (sin cambios)
function dragStart(e) {
    e.target.classList.add('dragging');
}

function dragEnd(e) {
    e.target.classList.remove('dragging');
}

function dragOver(e) {
    e.preventDefault();
    if (!e.target.classList.contains('filled')) {
        e.target.classList.add('drag-over');
    }
}

function drop(e) {
    e.preventDefault();
    const blankSpace = e.target;
    const word = document.querySelector('.dragging');
    
    if (!blankSpace.classList.contains('filled') && word) {
        const index = blankSpace.dataset.index;
        palabrasColocadas.set(parseInt(index), word.textContent);
        
        blankSpace.textContent = word.textContent;
        blankSpace.classList.add('filled');
        word.remove();
    }
}

// Función para cuando se acaba el tiempo
function tiempoAgotado() {
    clearInterval(temporizador);
    versiculosIncorrectos++;
    
    // Mostrar modal de tiempo agotado
    const tiempoAgotadoModal = new bootstrap.Modal(document.getElementById('tiempoAgotadoModal'));
    tiempoAgotadoModal.show();
    
    // Pasar al siguiente versículo después de 3 segundos
    setTimeout(() => {
        tiempoAgotadoModal.hide();
        siguienteVersiculo();
    }, 3000);
}

// Función para verificar respuestas
document.getElementById('checkButton').addEventListener('click', () => {
    const versiculo = versiculos[versiculoActual];
    let todasCorrectas = true;
    let puntosGanados = 0;

    document.querySelectorAll('.blank-space').forEach((space, index) => {
        const palabraColocada = palabrasColocadas.get(index);
        const palabraCorrecta = versiculo.palabrasOcultas[index];

        if (palabraColocada === palabraCorrecta) {
            space.classList.add('filled');
            space.classList.remove('error');
            // Más puntos para versículos difíciles
            puntosGanados += versiculo.dificultad === 'difícil' ? 30 : 20;
            // Puntos extra por tiempo restante
            puntosGanados += Math.floor(tiempoRestante / 2);
        } else {
            space.classList.add('error');
            todasCorrectas = false;
        }
    });

    if (todasCorrectas) {
        clearInterval(temporizador);
        puntuacion += puntosGanados;
        versiculosCorrectos++;
        document.getElementById('score').textContent = puntuacion;
        document.getElementById('score').classList.add('score-increment');
        
        // Mostrar botón siguiente
        document.getElementById('checkButton').style.display = 'none';
        document.getElementById('nextButton').style.display = 'inline-block';
    }
});

// Función para pasar al siguiente versículo
function siguienteVersiculo() {
    clearInterval(temporizador);
    versiculoActual++;
    cargarVersiculo();
}

// Event listener para el botón siguiente
document.getElementById('nextButton').addEventListener('click', siguienteVersiculo);

// Función para finalizar el juego
async function finalizarJuego() {
    clearInterval(temporizador);
    window.onbeforeunload = null;
    window.onpopstate = null;
    juegoIniciado = false;
    
    try {
        // Primero obtener la puntuación actual del usuario
        const responseScore = await fetch(`/api/user-score/${currentUser.id}`);
        const scoreData = await responseScore.json();
        const puntuacionTotal = Number(puntuacion) + Number(scoreData.currentScore || 0);

        // Guardar nueva puntuación
        const response = await fetch('/api/score', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: currentUser.id,
                score: puntuacion,
                gameType: 'versiculo-secreto'
            })
        });

        if (!response.ok) {
            throw new Error('Error al guardar la puntuación');
        }

        // Mostrar modal de fin de juego con puntuaciones y estadísticas
        document.getElementById('finalScore').textContent = puntuacion;
        document.getElementById('totalScore').textContent = puntuacionTotal;
        document.getElementById('versiculosCorrectos').textContent = versiculosCorrectos;
        document.getElementById('versiculosIncorrectos').textContent = versiculosIncorrectos;
        document.getElementById('porcentajeExito').textContent = 
            Math.round((versiculosCorrectos / versiculos.length) * 100);
        
        const gameOverModal = new bootstrap.Modal(document.getElementById('gameOverModal'));
        gameOverModal.show();
    } catch (error) {
        console.error('Error:', error);
        alert('Error al guardar la puntuación. Por favor, intenta de nuevo.');
    }
} 