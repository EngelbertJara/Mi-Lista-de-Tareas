// 1. Capturamos los elementos
const inputTarea = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const listaTareas = document.getElementById('listaTareas');

// 2. Función principal para agregar la tarea
function agregarTarea() {
    const textoTarea = inputTarea.value;

    // Evitamos tareas vacías
    if (textoTarea.trim() === '') {
        alert('Por favor, escribe una tarea.');
        return;
    }

    // A. Creamos el elemento 'li' y le ponemos el texto
    const li = document.createElement('li');
    li.textContent = textoTarea;

    // B. Creamos un contenedor para los dos botones de acción
    const contenedorBotones = document.createElement('div');
    contenedorBotones.className = 'contenedor-botones'; // Usamos la clase de CSS para separarlos

    // --- C. Creamos el Botón del Ticket Verde (✔) ---
    const btnCompletar = document.createElement('button');
    btnCompletar.textContent = '✔'; // Ícono Unicode de check
    btnCompletar.className = 'btn-accion btn-completar'; // Asignamos clases de CSS
    
    // LA NUEVA LÓGICA: Al hacer clic, enciende/apaga la clase .task-completed del li
    btnCompletar.onclick = function() {
        li.classList.toggle('task-completed');
    };

    // --- D. Creamos el Botón del Basurero Rojo (🗑) ---
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = '🗑'; // Ícono Unicode de basurero
    btnEliminar.className = 'btn-accion btn-eliminar'; // Asignamos clases de CSS
    
    // Lógica existente: Al hacer clic, borra el li
    btnEliminar.onclick = function() {
        listaTareas.removeChild(li);
    };

    // E. Armamos la estructura: Metemos los dos botones en su contenedor
    contenedorBotones.appendChild(btnCompletar);
    contenedorBotones.appendChild(btnEliminar);
    
    // F. Metemos el contenedor de botones dentro de la fila (li)
    li.appendChild(contenedorBotones);
    
    // G. Metemos la fila completa (li) a la lista principal (ul)
    listaTareas.appendChild(li);

    // H. Vaciamos el input
    inputTarea.value = '';
}

// 3. Eventos
btnAgregar.addEventListener('click', agregarTarea);

inputTarea.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});