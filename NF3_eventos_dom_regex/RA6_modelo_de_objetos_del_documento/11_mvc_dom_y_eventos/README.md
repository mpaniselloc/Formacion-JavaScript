# NF3 · RA6 · Parte 11 — MVC con DOM y eventos

En el NF2 hiciste MVC con clases y `onclick` en el HTML. Ahora lo completas con todo el NF3: la **vista** construye los elementos con el DOM y **escucha los eventos** con `addEventListener`; el **controlador** decide qué hacer; el **modelo** guarda los datos en un array.

- **11-A:** Quién hace qué.
- **11-B:** La vista avisa al controlador.
- **11-C:** Ocultar frente a eliminar, y contadores.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) y la carpeta [`practica_mvc/`](practica_mvc). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 11-A · Quién hace qué

## 1. Las tres capas con DOM y eventos

| Capa | Hace | **No** hace |
|---|---|---|
| **Modelo** (`modelo.js`) | Guarda los datos en un array, los valida (expresiones regulares), los añade, borra y cuenta | No toca el DOM ni sabe que hay botones |
| **Vista** (`vista.js`) | Busca los elementos, crea y borra nodos, pinta, lee los campos y **escucha** los eventos | No decide nada ni guarda datos |
| **Controlador** (`controlador.js`) | Recibe el aviso de la vista, pide al modelo que cambie y a la vista que pinte | No crea nodos ni guarda datos |

Flujo: **evento → vista → controlador → modelo → controlador → vista**.

## 2. Ficheros

```html
<script src="modelo.js"></script>
<script src="vista.js"></script>
<script src="controlador.js"></script>
<script>
    const app = new Controlador(new Modelo(), new Vista());
</script>
```

El HTML no lleva ni un `onclick`: todos los eventos se asignan desde la vista con `addEventListener`.

---

# 11-B · La vista avisa al controlador

## 3. La vista recibe funciones del controlador

La vista sabe **cuándo** ocurre algo (un clic, un `submit`), pero no **qué hacer**. Por eso ofrece métodos para que el controlador le pase la función que quiere que se ejecute (un *callback*):

```js
class Vista {
    constructor() {
        this.formulario = document.getElementById("formulario");
        this.campo = document.getElementById("nombre");
        this.lista = document.getElementById("lista");
    }

    // El controlador le dice a la vista qué hacer cuando se envíe el formulario
    alEnviar(funcion) {
        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            funcion(this.campo.value.trim());      // le pasa el dato ya leído
        });
    }

    // Un solo manejador para todos los botones de borrar (delegación)
    alBorrar(funcion) {
        this.lista.addEventListener("click", (e) => {
            if (e.target.classList.contains("borrar")) {
                funcion(Number(e.target.dataset.id));
            }
        });
    }

    pintar(socios) {
        this.lista.replaceChildren();              // vacía la lista
        socios.forEach(s => {
            const li = document.createElement("li");
            li.textContent = s.nombre + " ";
            const boton = document.createElement("button");
            boton.textContent = "Borrar";
            boton.className = "borrar";
            boton.dataset.id = s.id;
            li.appendChild(boton);
            this.lista.appendChild(li);
        });
    }
}
```

## 4. El controlador conecta

```js
class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;

        // Flechas: así "this" sigue siendo el controlador dentro de las funciones
        this.vista.alEnviar(nombre => this.anadir(nombre));
        this.vista.alBorrar(id => this.borrar(id));

        this.vista.pintar(this.modelo.socios);
    }

    anadir(nombre) {
        if (this.modelo.anadir(nombre)) this.vista.pintar(this.modelo.socios);
    }

    borrar(id) {
        this.modelo.borrar(id);
        this.vista.pintar(this.modelo.socios);
    }
}
```

**¿Por qué flechas?** Si pasaras `this.anadir` sin más, al ejecutarse desde el `addEventListener` el `this` ya no sería el controlador y `this.modelo` daría error. La flecha conserva el `this` de donde se escribió.

## 5. El modelo, sin DOM

```js
class Modelo {
    #siguienteId = 1;
    socios = [];

    anadir(nombre) {
        if (!/^[\p{L} ]{3,40}$/u.test(nombre)) return false;   // valida
        this.socios.push({ id: this.#siguienteId++, nombre });
        return true;
    }

    borrar(id) {
        this.socios = this.socios.filter(s => s.id !== id);
    }
}
```

Cada socio tiene un **`id` propio**: cuando se borran elementos, las posiciones del array cambian, pero el `id` no.

> ✍️ **Tu turno 1** — Abre [`practica.html`](practica.html): tiene el ejemplo de los socios completo en un solo archivo. Añádele un contador *"3 socios"* que se actualice al añadir y al borrar: un método `contar()` en el modelo, uno `mostrarTotal(n)` en la vista y la llamada desde el controlador.

---

# 11-C · Ocultar frente a eliminar

## 6. Dos cosas distintas

| Acción | En el modelo | En la vista |
|---|---|---|
| **Ocultar** | El dato **sigue** en el array, con `visible: false` | Desaparece de la lista |
| **Eliminar** | El dato **se borra** del array | Desaparece de la lista |
| **Mostrar** un oculto | Se cambia a `visible: true` | Vuelve a aparecer |

```js
// Modelo
ocultar(id) { this.buscar(id).visible = false; }
mostrar(id) { this.buscar(id).visible = true; }
visibles() { return this.cursos.filter(c => c.visible); }
```

Con eso, los contadores salen solos: **visibles** = `visibles().length`, **total** = `cursos.length`.

> 📒
>
> - Modelo = array + reglas; Vista = DOM + `addEventListener`; Controlador = conecta.
> - La vista ofrece métodos `alEnviar(funcion)`, `alBorrar(funcion)`…; el controlador le pasa flechas.
> - Cada dato con un `id` propio; los botones llevan `data-id`.
> - Ocultar ≠ eliminar: una propiedad `visible` en el modelo.

> ✍️ **Tu turno 2** — En [`practica_mvc/`](practica_mvc) tienes el esqueleto de una **lista de material del club** en MVC, con comentarios de lo que falta en cada archivo: añadir material (nombre con regex), botón **Ocultar** y botón **Eliminar** en cada uno, botones generales **Mostrar todos** y **Ocultar todos**, y el contador *"2 visibles de 5"*. La solución completa está en `practica_mvc/solucion/`.

---

## 🎯 Preguntas típicas

- *"Explica qué hace cada capa del MVC en una aplicación que manipula el DOM."*
- *"¿Por qué el modelo no debe usar `document.getElementById`?"*
- *"¿Qué diferencia hay entre ocultar un elemento de la lista y eliminarlo del array?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Agenda de contactos en MVC — carpeta `ej1_contactos_mvc/`
Nombre y teléfono validados con expresiones regulares, con el mensaje de error que devuelve el modelo. Lista con botón **Borrar** (delegación) y un buscador que filtra mientras se escribe. Todos los eventos con `addEventListener` desde la vista.

### Ejercicio 2 · En papel
Indica en qué archivo (modelo, vista o controlador) va cada línea:
1. `this.cursos.push({ id, codigo, nombre, visible: true });`
2. `document.getElementById("contador").textContent = visibles + " / " + total;`
3. `this.vista.alOcultar(id => this.ocultar(id));`
4. `return /^[A-Z]{3}\d{3}\/\d{2}$/.test(codigo);`
5. `boton.dataset.id = curso.id;`

---

## 🧪 Experimentos

1. En el controlador, cambia `this.vista.alBorrar(id => this.borrar(id))` por `this.vista.alBorrar(this.borrar)`. Lee el error al borrar.
2. Escribe `app.modelo.socios` en la consola después de añadir y borrar.

---

## ❓ Preguntas

1. ¿Por qué todos los `addEventListener` van en la vista?
2. ¿Por qué el controlador pasa flechas a la vista?
3. ¿Para qué sirve el `id` de cada dato y el `data-id` de cada botón?
4. ¿Cómo se calcula el número de elementos visibles?

---

## ✅ Conclusiones

- La vista construye el DOM y escucha los eventos; el controlador decide; el modelo guarda.
- La comunicación vista → controlador se hace con funciones (*callbacks*).
- Ocultar y eliminar son operaciones distintas del modelo.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
contar() { return this.socios.length; }                                    // Modelo
mostrarTotal(n) { document.getElementById("total").textContent = n + " socios"; }   // Vista
// Controlador: pinta todo; se llama en lugar de pintar()
refrescar() {
    this.vista.pintar(this.modelo.socios);
    this.vista.mostrarTotal(this.modelo.contar());
}
```

**Tu turno 2** — solución completa en `practica_mvc/solucion/`. La clave del controlador:
```js
constructor(modelo, vista) {
    this.modelo = modelo;
    this.vista = vista;
    this.vista.alAnadir(nombre => this.anadir(nombre));
    this.vista.alPulsarEnLista((accion, id) => this.accion(accion, id));
    this.refrescar();
}
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Modelo: `anadir(nombre, telefono)` devuelve el error o `""`, y `filtrar(texto)`. Vista: `alAnadir`, `alBorrar` y `alBuscar`. Ver `ej1_contactos_mvc/`.

**Ejercicio 2.** 1) Modelo · 2) Vista · 3) Controlador · 4) Modelo · 5) Vista.

**Preguntas.** 1) Es la capa que conoce la página. 2) Para que `this` siga siendo el controlador. 3) Identificar cada dato aunque cambien las posiciones, y saber desde el botón a cuál se refiere. 4) `datos.filter(d => d.visible).length`.
