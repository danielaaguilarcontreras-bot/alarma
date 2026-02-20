// script.js - Reloj con alarma

// Esperamos a que el DOM esté completamente cargado para manipular elementos
document.addEventListener('DOMContentLoaded', function() {
    // Obtenemos referencias a los elementos del DOM
    const elementoSegundos = document.getElementById('tiempoElegido');
    const elementoTextoAlarma = document.getElementById('textoAlarma');
    const elementoAudioAlarma = document.getElementById('audioAlarma');
    const btnAlarma = document.getElementById('btnAlarma');

    // Variable para guardar el timeout de la alarma actual (permite cancelarla)
    let timeoutAlarma = null;

    /**
     * Actualiza el contenido del reloj con la hora actual.
     * Se llama cada segundo mediante setInterval.
     */
    function actualizarReloj() {
        const ahora = new Date();
        const horas = String(ahora.getHours()).padStart(2, '0');
        const minutos = String(ahora.getMinutes()).padStart(2, '0');
        const segundos = String(ahora.getSeconds()).padStart(2, '0');
        elementoTextoAlarma.textContent = `${horas}:${minutos}:${segundos}`;
    }

    // Inicia la actualización periódica del reloj (cada 1000 ms)
    setInterval(actualizarReloj, 1000);

    /**
     * Activa la alarma: cambia el estilo visual y reproduce el sonido.
     */
    function activarAlarma() {
        // Añade la clase CSS que cambia el color y activa el parpadeo
        elementoTextoAlarma.classList.add('alarma');
        // Reproduce el sonido (el catch maneja posibles errores de autoplay)
        elementoAudioAlarma.play().catch(error => {
            console.log('Error al reproducir el audio:', error);
        });
    }

    /**
     * Cancela la alarma programada y elimina el estilo visual.
     */
    function cancelarAlarma() {
        if (timeoutAlarma) {
            clearTimeout(timeoutAlarma);   // Elimina la cuenta pendiente
            timeoutAlarma = null;
        }
        // Quita la clase de alarma para volver al estilo normal
        elementoTextoAlarma.classList.remove('alarma');
    }

    /**
     * Manejador del clic en el botón "Alarma".
     * Lee los segundos ingresados, valida, cancela alarmas previas y programa una nueva.
     */
    btnAlarma.addEventListener('click', function() {
        const segundos = parseInt(elementoSegundos.value, 10);

        // Validación: debe ser un número válido y no negativo
        if (isNaN(segundos) || segundos < 0) {
            alert('Por favor, ingresa un número de segundos válido (0 o más).');
            return;
        }

        // Cancela cualquier alarma anterior antes de programar la nueva
        cancelarAlarma();

        // Programa la nueva alarma: después de 'segundos' se ejecuta activarAlarma
        timeoutAlarma = setTimeout(activarAlarma, segundos * 1000);
    });

    // Muestra la hora inmediatamente al cargar la página
    actualizarReloj();
});