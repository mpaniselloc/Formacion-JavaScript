# NF2 · RA4 · Parte 09 — MVC con clases

En el NF1 hiciste MVC con funciones sueltas. Ahora juntas todo el módulo: **una clase para cada capa**, con sus datos dentro y conectadas entre sí.

- **09-A:** Las tres clases.
- **09-B:** Cómo se conectan: pasar objetos al constructor.
- **09-C:** De un solo archivo a varios.

> ✍️ **Cómo trabajar esta lección:** el **Tu turno 1** va en [`practica.html`](practica.html) y el **Tu turno 2**, en la carpeta [`practica_mvc/`](practica_mvc). Las soluciones están al final.

---

# 09-A · Una clase por capa

## 1. Repaso: quién hace qué

Piensa en un restaurante: la **cocina** prepara la comida (modelo), el **plato en la mesa** es lo que ves (vista) y el **camarero** va de un lado a otro (controlador). El cliente no entra en la cocina, y la cocina no sale a la mesa.

| Clase | Guarda | Hace | No debe |
|---|---|---|---|
| **Modelo** | Los datos (arrays, objetos) | Calcular, validar, añadir, buscar | Tocar el HTML |
| **Vista** | Los elementos de la página | Mostrar y leer el formulario | Calcular |
| **Controlador** | El modelo y la vista | Coordinar: recibe la acción, pide y manda mostrar | Guardar datos ni pintar |

## 2. Ejemplo completo: lista de socios

```js
// 1. MODELO: los datos y la lógica
class ModeloSocios {
    constructor() {
        this.socios = ["Eva", "Toni", "Antonio", "Cristina"];
    }
    obtenerSocios() {
        return this.socios;
    }
}

// 2. VISTA: solo muestra lo que le dan
class VistaSocios {
    mostrarSocios(lista) {
        document.getElementById("socios").innerHTML =
            lista.map(socio => "<li>" + socio + "</li>").join("");
    }
}

// 3. CONTROLADOR: conecta los dos
class ControladorSocios {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    iniciar() {
        const lista = this.modelo.obtenerSocios();   // pide los datos
        this.vista.mostrarSocios(lista);             // manda mostrarlos
    }
}

// 4. ARRANQUE
const app = new ControladorSocios(new ModeloSocios(), new VistaSocios());
app.iniciar();
```

> ✍️ **Tu turno 1** — En el hueco 1 de `practica.html` tienes este código. Añade a la aplicación:
> 1. En el modelo, `contar()`, que devuelva cuántos socios hay.
> 2. En la vista, `mostrarTotal(n)`, que escriba *"4 socios"* en `#total`.
> 3. En el controlador, la llamada que une los dos.

---

# 09-B · Cómo se conectan

## 3. Pasar objetos al constructor

El controlador **recibe** el modelo y la vista en su constructor y los guarda en `this`. A esto se le llama **inyección de dependencias**: en lugar de fabricar lo que necesita, se lo dan hecho.

Ventaja: puedes cambiar una pieza sin tocar las demás. Para mostrar los socios en una tabla, creas `VistaTabla` con el mismo método `mostrarSocios` y cambias **solo la línea del arranque**.

## 4. Reaccionar a un botón

```html
<input type="text" id="nombre">
<button onclick="app.anadir()">Añadir</button>
```

```js
class ControladorSocios {
    // …
    anadir() {
        const nombre = this.vista.leerNombre();            // 1. la vista lee el input
        if (this.modelo.anadir(nombre)) {                  // 2. el modelo valida y guarda
            this.vista.mostrarSocios(this.modelo.obtenerSocios());   // 3. la vista se actualiza
        } else {
            this.vista.mostrarError("Escribe un nombre que no esté repetido");
        }
    }
}
```

Fíjate en quién hace cada cosa: la vista **lee**, el modelo **decide si es válido** y el controlador solo **reparte**.

---

# 09-C · En varios archivos

## 5. Estructura habitual

```
mi_app/
├── index.html
├── modelo.js        class Modelo { … }
├── vista.js         class Vista { … }
└── controlador.js   class Controlador { … }
```

```html
<script src="modelo.js"></script>
<script src="vista.js"></script>
<script src="controlador.js"></script>
<script>
    const app = new Controlador(new Modelo(), new Vista());
    app.iniciar();
</script>
```

El arranque va **el último**, porque usa las tres clases y las clases no se pueden usar antes de declararlas.

> 📒
>
> - **Modelo** = datos y reglas · **Vista** = leer y mostrar · **Controlador** = coordinar.
> - El controlador recibe los otros dos en el **constructor**.
> - Flujo: acción → controlador → modelo → controlador → vista.

> ✍️ **Tu turno 2** — En [`practica_mvc/`](practica_mvc) tienes `index.html` y tres archivos `.js` con los comentarios de lo que falta. Construye un **contador de puntos** de un partido entre dos equipos:
> - **Modelo:** privado `#puntos = [0, 0]`; `sumar(equipo)`, `reiniciar()`, `get puntos()` y `ganador()`, que devuelve `0` o `1` si ese equipo llega a 10, y `-1` si no hay ganador.
> - **Vista:** `mostrar(puntos)` y `mostrarGanador(numero)`.
> - **Controlador:** `punto(equipo)` y `reiniciar()`. Si ya hay un ganador, no se suman más puntos.

---

## 🎯 Preguntas típicas

- *"Explica el patrón MVC con clases: qué responsabilidad tiene cada una."*
- *"Comenta cada línea de este controlador."*
- *"¿Por qué el controlador recibe el modelo y la vista en el constructor?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Mayúsculas en MVC — carpeta `ej1_mayusculas_mvc/`
Un `input`, un botón y un párrafo. El modelo guarda el nombre y lo devuelve en mayúsculas; la vista lo lee y lo muestra; el controlador los conecta. Si está vacío, aparece un aviso.

### Ejercicio 2 · Lista de tareas en MVC — carpeta `ej2_tareas_mvc/`
Añadir tareas, marcarlas como hechas, borrarlas y mostrar *"2 pendientes de 5"*. El modelo guarda un array de objetos `{ id, texto, hecha }` en **`localStorage`**, para que no se pierdan al recargar.

---

## 🧪 Experimentos

1. Pon el `<script>` de arranque el primero → `ReferenceError: Controlador is not defined`.
2. En el ejercicio 2, crea una segunda vista que muestre las tareas solo en la consola y úsala en el arranque. ¿Has tenido que tocar el modelo?
3. Escribe `onclick="anadir()"` en lugar de `onclick="app.anadir()"` → `anadir is not defined`: el método pertenece al objeto `app`.

---

## ❓ Preguntas

1. ¿Qué clase debería validar que un nombre no está repetido?
2. ¿Qué clase usa `document.getElementById`?
3. ¿Por qué el arranque va en el último `<script>`?
4. ¿Qué cambiarías para mostrar los datos en una tabla en lugar de en una lista?

---

## ✅ Conclusiones

- Cada capa es una **clase** con una sola responsabilidad.
- El controlador los **recibe** y los coordina: cada pieza se puede cambiar por separado.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
// En ModeloSocios
contar() { return this.socios.length; }
// En VistaSocios
mostrarTotal(n) { document.getElementById("total").innerHTML = n + " socios"; }
// En ControladorSocios, dentro de iniciar()
this.vista.mostrarTotal(this.modelo.contar());
```

**Tu turno 2** — solución completa en [`practica_mvc/solucion/`](practica_mvc/solucion). La parte clave del controlador:
```js
punto(equipo) {
    if (this.modelo.ganador() !== -1) { return; }    // el partido ya ha terminado
    this.modelo.sumar(equipo);
    this.vista.mostrar(this.modelo.puntos);
    this.vista.mostrarGanador(this.modelo.ganador());
}
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** El modelo devuelve `this.nombre.toUpperCase()`; no sabe nada del `input` ni del párrafo.

**Ejercicio 2.** Cada tarea lleva su `id`, porque la posición en el array cambia al borrar.

**Preguntas.** 1) El modelo. 2) La vista. 3) Porque usa las tres clases. 4) Solo la vista.
