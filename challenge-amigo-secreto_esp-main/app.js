let amigos = [];

/**
 * Añade un nuevo amigo a la lista.
 * Esta función ya era compatible con tu HTML.
 */
function agregarAmigo() {
    const campoAmigo = document.getElementById('amigo');
    const nombreAmigo = campoAmigo.value.trim();

    if (nombreAmigo === '') {
        alert('Por favor, escribe un nombre válido.');
        return;
    }

    if (amigos.map(a => a.toLowerCase()).includes(nombreAmigo.toLowerCase())) {
        alert('Este nombre ya ha sido agregado.');
        campoAmigo.value = '';
        return;
    }

    amigos.push(campoAmigo.value);
    actualizarLista();
    campoAmigo.value = '';
    campoAmigo.focus();
}

/**
 * Muestra la lista actualizada de amigos en la pantalla.
 */
function actualizarLista() {
    // CORRECCIÓN: Se usa 'listaAmigos' para coincidir con el id del HTML original.
    const listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML = ''; 

    for (let i = 0; i < amigos.length; i++) {
        const elementoAmigo = document.createElement('li');
        elementoAmigo.textContent = amigos[i];
        listaHTML.appendChild(elementoAmigo);
    }
}

/**
 * CORRECCIÓN: La función se renombra a 'sortearAmigo' para coincidir
 * con el onclick="sortearAmigo()" del botón en el HTML original.
 */
function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Debes agregar al menos 2 amigos para realizar el sorteo.');
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];

    // CORRECCIÓN: Se usa 'resultado' para coincidir con el id del HTML original.
    const resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = `¡El amigo secreto es: <strong>${amigoSorteado}</strong>!`;
}

/**
 * Función extra para reiniciar. No hay un botón en el HTML original para ella,
 * pero la dejamos aquí por si se quiere añadir en el futuro.
 */
function reiniciar() {
    amigos = [];
    document.getElementById('amigo').value = '';
    // Usa los IDs correctos del HTML original
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
    document.getElementById('amigo').focus();
}