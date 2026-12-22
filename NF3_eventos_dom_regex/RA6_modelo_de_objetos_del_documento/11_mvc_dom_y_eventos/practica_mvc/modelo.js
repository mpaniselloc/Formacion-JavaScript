// ✍️ Tu turno 2 · MODELO: datos y reglas. Nada de document aquí.

class Modelo {
    // Propiedad privada para dar un id distinto a cada material
    #siguienteId = 1;

    // Array de objetos { id, nombre, visible }
    material = [];

    // 1. anadir(nombre): valida con /^[\p{L} ]{3,30}$/u.
    //    Si no es válido devuelve "Solo letras y espacios, de 3 a 30";
    //    si ya existe ese nombre (sin distinguir mayúsculas), "Ya está en la lista";
    //    si todo va bien, lo añade con visible: true y devuelve "".


    // 2. eliminar(id): lo quita del array (filter).


    // 3. ocultar(id) y mostrar(id): cambian su propiedad visible.


    // 4. mostrarTodos() y ocultarTodos().


    // 5. visibles(): devuelve solo los visibles.

}
