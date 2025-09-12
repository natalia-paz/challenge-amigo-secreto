// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// 1. Array que almacena los nombres de los amigos.
let nombresAmigos = [];

// 2. Función que agrega un nombre al array nombreAmigos.
function agregarAmigo() {

    //Captura el texto ingresado y lo agrega al array.
    let nombreIngresado = document.getElementById("amigo").value;

    //Muestra una alerta si el input está vacío y agrega el nombre al array si no lo está.
    if (nombreIngresado === "") {
        alert ("Por favor, ingresa el nombre de un amigo.");
    } else {
        nombresAmigos.push(nombreIngresado);
    }

    //Limpia el input después de agregar el nombre.
    document.getElementById("amigo").value = "";

    //Llama a la función para mostrar la lista actualizada de amigos.
    mostrarAmigosLista();
}

// 3. Función que recorre el array nombresAmigos y agrega los nombre a una lista.
function mostrarAmigosLista() {

    //Selecciona la lista en el HTML.
    let lista = document.getElementById("listaAmigos");

    //Limpia la lista antes de mostrar los nombres.
    lista.innerHTML = "";

    //Recorre el array y crea un elemento de lista por cada nombre.
    for (let i = 0; i < nombresAmigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = nombresAmigos[i];
        lista.appendChild(li);
    }
}

// 4. Función para sortear un amigo al azar almacenado en el array nombresAmigos.
function sortearAmigo() {
    //Verifica que el array no esté vacío y tenga al menos dos nombres.
    if (nombresAmigos.length <= 1) {
        
        alert("Por favor, agrega al menos dos nombres.");
    } else {
        //Se elige una posición al azar del array.
        let resultado = Math.floor(Math.random() * nombresAmigos.length);

        //Se muestra el resultado en el HTML.
        let sorteo = document.getElementById("resultado");
        sorteo.innerHTML = nombresAmigos[resultado];
    }
}