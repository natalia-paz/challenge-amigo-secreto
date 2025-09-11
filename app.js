// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

//Array que almacena los nombres de los amigos.
let nombresAmigos = [];

//Función que agrega un nombre al array de amigos.
function agregarAmigo() {

    //Captura el valor del input y lo agrega al array.
    let nombreIngresado = document.getElementById("amigo").value;

    //Muestra una alerta si el input está vacío y agrega el nombre al array si no lo está.
    if (nombreIngresado === "") {
        alert ("Por favor, ingresa el nombre de un amigo.");
    } else {
        nombresAmigos.push(nombreIngresado);
    }

    //Limpia el input después de agregar el nombre.
    document.getElementById("amigo").value = "";
}