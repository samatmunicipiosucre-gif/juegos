// Base de datos de personajes bíblicos
const personajes = [
    // Dificultad Media
    {
        nombre: "Moisés",
        pistas: [
            "Fui criado como un príncipe en Egipto",
            "Dios me habló a través de una zarza ardiente",
            "Guié al pueblo de Israel fuera de la esclavitud"
        ]
    },
    {
        nombre: "David",
        pistas: [
            "Era pastor de ovejas en mi juventud",
            "Vencí a un gigante con una honda",
            "Fui rey de Israel y escribí muchos salmos"
        ]
    },
    {
        nombre: "Ester",
        pistas: [
            "Fui elegida reina por mi belleza",
            "Mi primo Mardoqueo me crió",
            "Salvé a mi pueblo del genocidio"
        ]
    },
    {
        nombre: "Daniel",
        pistas: [
            "Fui llevado cautivo a Babilonia",
            "Interpreté sueños para el rey",
            "Sobreviví al foso de los leones"
        ]
    },
    {
        nombre: "Pablo",
        pistas: [
            "Antes perseguía a los cristianos",
            "Tuve un encuentro con Jesús en el camino a Damasco",
            "Escribí muchas cartas del Nuevo Testamento"
        ]
    },
    {
        nombre: "José",
        pistas: [
            "Mi padre me regaló una túnica de colores",
            "Interpreté los sueños del Faraón",
            "Mis hermanos me vendieron como esclavo"
        ]
    },
    {
        nombre: "Noé",
        pistas: [
            "Dios me pidió construir algo muy grande",
            "Los animales vinieron de dos en dos",
            "Vi un arcoíris como señal de la promesa de Dios"
        ]
    },
    {
        nombre: "María",
        pistas: [
            "Un ángel me visitó con noticias sorprendentes",
            "Mi hijo nació en Belén",
            "Soy conocida como la madre de Jesús"
        ]
    },
    {
        nombre: "Pedro",
        pistas: [
            "Era pescador antes de seguir a Jesús",
            "Caminé sobre el agua brevemente",
            "Negué a Jesús tres veces antes que cantara el gallo"
        ]
    },
    {
        nombre: "Abraham",
        pistas: [
            "Dios me pidió dejar mi tierra natal",
            "Me prometió descendientes como las estrellas",
            "Estuve dispuesto a sacrificar a mi hijo por fe"
        ]
    },
    {
        nombre: "Sansón",
        pistas: [
            "Mi fuerza estaba en mi cabello",
            "Maté a mil hombres con una quijada de asno",
            "Dalila descubrió mi secreto"
        ]
    },
    {
        nombre: "Ruth",
        pistas: [
            "Seguí a mi suegra a una tierra extranjera",
            "Trabajé recogiendo espigas en los campos",
            "Me casé con Booz y soy bisabuela del rey David"
        ]
    },
    {
        nombre: "Jonás",
        pistas: [
            "Intenté huir de Dios en un barco",
            "Pasé tres días en el vientre de un gran pez",
            "Prediqué en Nínive y la ciudad se arrepintió"
        ]
    },
    {
        nombre: "Juan el Bautista",
        pistas: [
            "Comía langostas y miel silvestre",
            "Bauticé a Jesús en el río Jordán",
            "Dije que no era digno de desatar sus sandalias"
        ]
    },
    {
        nombre: "Salomón",
        pistas: [
            "Pedí sabiduría a Dios en vez de riquezas",
            "Construí el primer templo en Jerusalén",
            "Escribí muchos proverbios y el Cantar de los Cantares"
        ]
    },
    // Dificultad Difícil
    {
        nombre: "Débora",
        pistas: [
            "Fui jueza y profetisa de Israel",
            "Lideré junto a Barac una victoria contra Sísara",
            "Me sentaba bajo una palmera para juzgar"
        ]
    },
    {
        nombre: "Ezequiel",
        pistas: [
            "Vi una visión de un valle de huesos secos",
            "Tuve que acostarme de lado por 430 días",
            "Vi criaturas con cuatro rostros en mis visiones"
        ]
    },
    {
        nombre: "Priscila",
        pistas: [
            "Trabajaba haciendo tiendas con mi esposo",
            "Ayudé a instruir a Apolos en el camino",
            "Pablo nos mencionó como colaboradores"
        ]
    },
    {
        nombre: "Nehemías",
        pistas: [
            "Era copero del rey Artajerjes",
            "Dirigí la reconstrucción de los muros de Jerusalén",
            "Completé la obra en 52 días a pesar de la oposición"
        ]
    },
    {
        nombre: "Eliseo",
        pistas: [
            "Recibí una doble porción del espíritu de mi maestro",
            "Hice flotar un hacha en el agua",
            "Unos osos atacaron a quienes se burlaron de mí"
        ]
    },
    {
        nombre: "Rahab",
        pistas: [
            "Vivía en los muros de Jericó",
            "Escondí a los espías israelitas",
            "Un cordón rojo salvó a mi familia"
        ]
    },
    {
        nombre: "Bernabé",
        pistas: [
            "Mi nombre significa 'hijo de consolación'",
            "Vendí un campo para ayudar a la iglesia primitiva",
            "Acompañé a Pablo en su primer viaje misionero"
        ]
    },
    {
        nombre: "Jeremías",
        pistas: [
            "Me llamaron el profeta llorón",
            "Dios me llamó desde el vientre de mi madre",
            "Me arrojaron a una cisterna llena de lodo"
        ]
    },
    {
        nombre: "Lidia",
        pistas: [
            "Vendía telas púrpura en Tiatira",
            "Fui la primera convertida en Europa",
            "Mi casa se convirtió en centro de reunión"
        ]
    },
    {
        nombre: "Josué",
        pistas: [
            "Fui ayudante de Moisés",
            "Las murallas cayeron después de marchar siete días",
            "Hice que el sol se detuviera en el cielo"
        ]
    },
    {
        nombre: "Aarón",
        pistas: [
            "Fui el primer sumo sacerdote de Israel",
            "Mi vara floreció con almendras",
            "Hice un becerro de oro cuando mi hermano estaba ausente"
        ]
    },
    {
        nombre: "Marta",
        pistas: [
            "Me preocupaba mucho por servir",
            "Mi hermana escogió la mejor parte",
            "Jesús resucitó a mi hermano"
        ]
    },
    {
        nombre: "Isaías",
        pistas: [
            "Vi al Señor alto y sublime en el templo",
            "Un serafín tocó mis labios con un carbón encendido",
            "Profetice sobre el Siervo Sufriente"
        ]
    },
    {
        nombre: "Timoteo",
        pistas: [
            "Mi madre era judía y mi padre griego",
            "Pablo me consideraba como un hijo",
            "Recibí dos cartas del apóstol que llevan mi nombre"
        ]
    },
    {
        nombre: "Ana",
        pistas: [
            "Oré por un hijo en el templo",
            "Entregué a mi hijo para servir a Dios",
            "Compuse un cántico de alabanza"
        ]
    },
    {
        nombre: "Esteban",
        pistas: [
            "Fui uno de los siete primeros diáconos",
            "Mi rostro brillaba como el de un ángel",
            "Fui el primer mártir cristiano"
        ]
    },
    {
        nombre: "Rut",
        pistas: [
            "Dije: tu pueblo será mi pueblo y tu Dios mi Dios",
            "Recogí espigas en los campos de mi futuro esposo",
            "Soy antepasada del rey David"
        ]
    },
    {
        nombre: "Felipe",
        pistas: [
            "Evangelicé en Samaria",
            "El Espíritu me transportó después de un bautismo",
            "Expliqué Isaías a un funcionario etíope"
        ]
    },
    {
        nombre: "Rebeca",
        pistas: [
            "Di de beber a los camellos del siervo de Abraham",
            "Tuve gemelos que luchaban en mi vientre",
            "Ayudé a mi hijo menor a obtener la bendición"
        ]
    },
    {
        nombre: "Zacarías",
        pistas: [
            "Quedé mudo por no creer al ángel",
            "Mi esposa era descendiente de Aarón",
            "Nombré a mi hijo Juan a pesar de la tradición"
        ]
    },
    {
        nombre: "Cornelio",
        pistas: [
            "Era centurión romano en Cesarea",
            "Un ángel me dijo que llamara a Pedro",
            "Fui el primer gentil convertido al cristianismo"
        ]
    },
    {
        nombre: "Elisabet",
        pistas: [
            "Era de edad avanzada cuando concebí",
            "Mi bebé saltó cuando recibí una visita especial",
            "Mi hijo preparó el camino para el Mesías"
        ]
    },
    {
        nombre: "Balaam",
        pistas: [
            "Mi asna me habló",
            "Un ángel con espada me detuvo en el camino",
            "No pude maldecir lo que Dios había bendecido"
        ]
    },
    {
        nombre: "Dorcas",
        pistas: [
            "Hacía túnicas y vestidos para las viudas",
            "Vivía en Jope",
            "Pedro me resucitó de los muertos"
        ]
    },
    {
        nombre: "Barrabás",
        pistas: [
            "Era un preso famoso",
            "El pueblo me eligió en lugar de Jesús",
            "Fui liberado durante la fiesta de la Pascua"
        ]
    },
    {
        nombre: "Noemí",
        pistas: [
            "Perdí a mi esposo y mis dos hijos en Moab",
            "Me llamaron Mara por mi amargura",
            "Mi nuera se negó a dejarme"
        ]
    }
];

// Variables del juego
let currentUser = null;
let personajesJuego = [];
let personajeActual = 0;
let pistasUsadas = 0;
let puntuacion = 0;
let juegoIniciado = false;
let estadisticas = {
    adivinados: 0,
    totalPistas: 0
};

// Variables del temporizador
const TIEMPO_POR_PREGUNTA = 60; // 60 segundos por pregunta
let tiempoRestante = TIEMPO_POR_PREGUNTA;
let temporizador = null;

// Cargar usuario y verificar estado del juego
document.addEventListener('DOMContentLoaded', () => {
    loadUserFromLocalStorage();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    document.getElementById('username').textContent = currentUser.username;
    verificarAbandonoJuego();
});

// Función para cargar usuario desde localStorage
function loadUserFromLocalStorage() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
}

// Función para marcar juego como abandonado
function marcarJuegoAbandonado() {
    if (juegoIniciado && personajeActual < 10) {
        localStorage.setItem('juego_abandonado_' + currentUser.id, JSON.stringify({
            tipo: 'memoria-biblica',
            timestamp: new Date().getTime()
        }));
    }
}

// Verificar si el usuario abandonó un juego anterior
async function verificarAbandonoJuego() {
    const abandonoData = localStorage.getItem('juego_abandonado_' + currentUser.id);
    if (abandonoData) {
        const abandono = JSON.parse(abandonoData);
        if (abandono.tipo === 'memoria-biblica') {
            try {
                await fetch('/api/score', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        userId: currentUser.id,
                        score: -500,
                        gameType: 'memoria-biblica'
                    })
                });
                
                const penalizacionModal = new bootstrap.Modal(document.getElementById('penalizacionModal'));
                penalizacionModal.show();
                
                localStorage.removeItem('juego_abandonado_' + currentUser.id);
                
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

// Prevenir cierre de ventana durante el juego
window.addEventListener('beforeunload', (e) => {
    if (juegoIniciado && personajeActual < 10) {
        marcarJuegoAbandonado();
        e.preventDefault();
        e.returnValue = '¡El juego está en progreso! Si sales ahora, serás penalizado con -500 puntos.';
        return e.returnValue;
    }
});

// Event Listeners
document.getElementById('startButton').addEventListener('click', iniciarJuego);
document.querySelectorAll('.hint-button').forEach(button => {
    button.addEventListener('click', revelarPista);
});
document.getElementById('submitAnswer').addEventListener('click', verificarRespuesta);
document.getElementById('answerInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        verificarRespuesta();
    }
});

// Función para iniciar el juego
async function iniciarJuego() {
    try {
        const response = await fetch(`/api/user-played/${currentUser.id}/memoria-biblica`);
        const data = await response.json();
        
        if (data.hasPlayed) {
            const oneAttemptModal = new bootstrap.Modal(document.getElementById('oneAttemptModal'));
            oneAttemptModal.show();
            return;
        }
        
        // Iniciar juego
        juegoIniciado = true;
        personajesJuego = [...personajes]
            .sort(() => Math.random() - 0.5)
            .slice(0, 10);
        
        document.getElementById('startScreen').style.display = 'none';
        document.getElementById('gameScreen').style.display = 'block';
        
        // Inicializar el primer personaje y el temporizador
        personajeActual = 0;
        cargarPersonaje();
    } catch (error) {
        console.error('Error:', error);
        showAlert('Error al verificar el estado del juego', true);
    }
}

// Función para cargar un nuevo personaje
function cargarPersonaje() {
    if (personajeActual >= 10) {
        if (temporizador) {
            clearInterval(temporizador);
        }
        finalizarJuego();
        return;
    }

    // Resetear estado
    pistasUsadas = 0;
    document.querySelectorAll('.hint-text').forEach(hint => {
        hint.style.display = 'none';
        hint.textContent = '';
    });
    document.querySelectorAll('.hint-button').forEach((button, index) => {
        button.disabled = index > 0;
    });
    document.getElementById('answerInput').value = '';

    // Actualizar progreso
    document.getElementById('currentCharacter').textContent = personajeActual + 1;
    document.getElementById('progressBar').style.width = `${(personajeActual + 1) * 10}%`;

    // Iniciar temporizador para el nuevo personaje
    iniciarTemporizador();
}

// Función para iniciar el temporizador
function iniciarTemporizador() {
    // Limpiar temporizador existente si hay uno
    if (temporizador) {
        clearInterval(temporizador);
    }
    
    // Reiniciar tiempo
    tiempoRestante = TIEMPO_POR_PREGUNTA;
    
    // Actualizar display inicial
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        timerElement.textContent = tiempoRestante;
        timerElement.classList.remove('text-danger');
    }
    
    // Iniciar nuevo temporizador
    temporizador = setInterval(() => {
        const timerElement = document.getElementById('timer');
        if (timerElement) {
            tiempoRestante--;
            timerElement.textContent = tiempoRestante;
            
            // Cambiar color cuando quede poco tiempo
            if (tiempoRestante <= 10) {
                timerElement.classList.add('text-danger');
            }
            
            // Si se acabó el tiempo
            if (tiempoRestante <= 0) {
                clearInterval(temporizador);
                tiempoAgotado();
            }
        }
    }, 1000);
}

// Función para manejar cuando se acaba el tiempo
function tiempoAgotado() {
    // Restar puntos
    puntuacion -= 50;
    const scoreElement = document.getElementById('score');
    if (scoreElement) {
        scoreElement.textContent = puntuacion;
    }
    
    // Mostrar modal de tiempo agotado
    const timeoutModal = new bootstrap.Modal(document.getElementById('timeoutModal'));
    timeoutModal.show();
    
    // Cerrar modal automáticamente después de 2 segundos y pasar al siguiente personaje
    setTimeout(() => {
        timeoutModal.hide();
        personajeActual++;
        cargarPersonaje();
    }, 2000);
}

// Función para revelar pista
function revelarPista(e) {
    const hintNumber = parseInt(e.target.dataset.hint);
    const personaje = personajesJuego[personajeActual];
    
    // Obtener el contenedor de la pista actual
    const hintBox = document.getElementById(`hint${hintNumber}`);
    if (!hintBox) return;
    
    // Mostrar pista
    const hintText = hintBox.querySelector('.hint-text');
    if (hintText) {
        hintText.textContent = personaje.pistas[hintNumber - 1];
        hintText.style.display = 'block';
        hintText.classList.add('revealed');
    }
    
    // Desactivar botón actual
    e.target.disabled = true;
    
    // Activar siguiente botón si existe
    if (hintNumber < 3) {
        const nextHintBox = document.getElementById(`hint${hintNumber + 1}`);
        if (nextHintBox) {
            const nextButton = nextHintBox.querySelector('.hint-button');
            if (nextButton) {
                nextButton.disabled = false;
            }
        }
    }
    
    pistasUsadas++;
    estadisticas.totalPistas++;
}

// Función para saltar pregunta
function saltarPregunta() {
    // Detener el temporizador actual
    if (temporizador) {
        clearInterval(temporizador);
    }
    
    // Restar puntos por saltar
    puntuacion -= 100;
    document.getElementById('score').textContent = puntuacion;
    
    // Mostrar modal informativo
    const skipModal = new bootstrap.Modal(document.getElementById('skipModal'));
    skipModal.show();
    
    // Cerrar modal automáticamente después de 2 segundos y pasar a la siguiente pregunta
    setTimeout(() => {
        skipModal.hide();
        personajeActual++;
        cargarPersonaje();
    }, 2000);
}

// Función para normalizar texto (remover tildes y convertir a minúsculas)
function normalizarTexto(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// Función para verificar respuesta
function verificarRespuesta() {
    const respuesta = document.getElementById('answerInput').value.trim().toLowerCase();
    const personaje = personajesJuego[personajeActual];
    
    // Normalizar tanto la respuesta del usuario como el nombre del personaje
    const respuestaNormalizada = normalizarTexto(respuesta);
    const nombreNormalizado = normalizarTexto(personaje.nombre);
    
    if (respuestaNormalizada === nombreNormalizado) {
        // Detener el temporizador solo si la respuesta es correcta
        if (temporizador) {
            clearInterval(temporizador);
        }
        
        // Calcular puntos según pistas usadas
        let puntosGanados;
        switch (pistasUsadas) {
            case 1:
                puntosGanados = 300;
                break;
            case 2:
                puntosGanados = 200;
                break;
            case 3:
                puntosGanados = 100;
                break;
            default:
                puntosGanados = 0;
        }
        
        puntuacion += puntosGanados;
        estadisticas.adivinados++;
        
        // Mostrar modal de respuesta correcta
        document.getElementById('pointsEarned').textContent = puntosGanados;
        const correctModal = new bootstrap.Modal(document.getElementById('correctModal'));
        correctModal.show();
        
        // Actualizar puntuación
        document.getElementById('score').textContent = puntuacion;
        
        // Cerrar modal automáticamente después de 2 segundos y pasar al siguiente personaje
        setTimeout(() => {
            correctModal.hide();
            personajeActual++;
            cargarPersonaje();
        }, 2000);
    } else {
        // Limpiar el campo de respuesta
        document.getElementById('answerInput').value = '';
        
        // Mostrar modal de respuesta incorrecta
        const incorrectModal = new bootstrap.Modal(document.getElementById('incorrectModal'));
        incorrectModal.show();
        
        // Cerrar modal automáticamente después de 1.5 segundos
        setTimeout(() => {
            incorrectModal.hide();
        }, 1500);
    }
}

// Función para finalizar el juego
async function finalizarJuego() {
    juegoIniciado = false;
    window.onbeforeunload = null;
    
    try {
        // Guardar puntuación
        await fetch('/api/score', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: currentUser.id,
                score: puntuacion,
                gameType: 'memoria-biblica'
            })
        });
        
        // Mostrar pantalla de resultados
        document.getElementById('gameScreen').style.display = 'none';
        document.getElementById('resultScreen').style.display = 'block';
        
        // Actualizar estadísticas
        document.getElementById('finalScore').textContent = puntuacion;
        document.getElementById('correctGuesses').textContent = estadisticas.adivinados;
        document.getElementById('hintsUsed').textContent = estadisticas.totalPistas;
        document.getElementById('accuracy').textContent = 
            `${Math.round((estadisticas.adivinados / 10) * 100)}%`;
        
    } catch (error) {
        console.error('Error al guardar puntuación:', error);
        showAlert('Error al guardar la puntuación', true);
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
    
    document.querySelector('.container').insertBefore(alertDiv, document.querySelector('.container').firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
} 