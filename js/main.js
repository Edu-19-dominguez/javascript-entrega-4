const peliculas = ["Titanic", "Avatar", "Shrek", "Cars", "Toy Story"];

function mostrarPeliculas() {
    console.log("== CATÁLOGO DE PELÍCULAS ==");

    for (const pelicula of peliculas) {
        console.log(pelicula);
    }
}

function agregarAlFinal() {
    let pelicula = prompt("Ingrese una película:");
    peliculas.push(pelicula);

    console.log("Película agregada al final.");
}

function agregarAlInicio() {
    let pelicula = prompt("Ingrese una película:");
    peliculas.unshift(pelicula);

    console.log("Película agregada al inicio.");
}

function eliminarPelicula() {
    let pelicula = prompt("Ingrese la película que desea eliminar:");

    let indice = peliculas.indexOf(pelicula);

    if (indice !== -1) {
        peliculas.splice(indice, 1);
        console.log("Película eliminada correctamente.");
    } else {
        console.log("La película no existe en el catálogo.");
    }
}

function buscarPelicula() {
    let pelicula = prompt("Ingrese la película que desea buscar:");

    if (peliculas.includes(pelicula)) {
        console.log("La película existe.");
        console.log("Posición: " + peliculas.indexOf(pelicula));
    } else {
        console.log("La película no existe.");
    }
}

function reemplazarPelicula() {
    let pelicula = prompt("Ingrese la película que desea reemplazar:");

    let indice = peliculas.indexOf(pelicula);

    if (indice !== -1) {
        let nuevaPelicula = prompt("Ingrese la nueva película:");

        peliculas.splice(indice, 1, nuevaPelicula);

        console.log("Película reemplazada correctamente.");
    } else {
        console.log("La película no existe en el catálogo.");
    }
}

let opcion = "";

while (opcion !== "7") {

    opcion = prompt(
        "== CATÁLOGO DE PELÍCULAS ==\n" +
        "1 - Agregar película al final\n" +
        "2 - Agregar película al inicio\n" +
        "3 - Eliminar película\n" +
        "4 - Buscar película\n" +
        "5 - Reemplazar película\n" +
        "6 - Mostrar catálogo\n" +
        "7 - Salir"
    );

    switch (opcion) {

        case "1":
            agregarAlFinal();
            break;

        case "2":
            agregarAlInicio();
            break;

        case "3":
            eliminarPelicula();
            break;

        case "4":
            buscarPelicula();
            break;

        case "5":
            reemplazarPelicula();
            break;

        case "6":
            mostrarPeliculas();
            break;

        case "7":
            console.log("Fin del catálogo de películas.");
            break;

        default:
            console.log("Opción inválida.");
    }
}