# NF4 · RA7 · Parte 07 — MVC con fetch

Juntamos todo: una aplicación **MVC** cuyos datos vienen del **servidor**. El modelo es el único que hace peticiones (con `async` / `await`), la vista pinta y escucha, y el controlador espera al modelo y decide qué mostrar: *cargando*, los datos o el error.

- **07-A:** Un modelo asíncrono.
- **07-B:** El controlador espera: carga, datos y errores.
- **07-C:** Guardar en local lo que el servidor no guarda.

> ✍️ **Cómo trabajar esta lección:** abre la carpeta [`catalogo_mvc/`](catalogo_mvc) **con Live Server** (lee la portada del RA). Cada vez que veas **✍️ Tu turno**, para, escribe el código y recarga. Las soluciones están al final.

---

# 07-A · Un modelo asíncrono

## 1. Quién hace qué

| Capa | Hace |
|---|---|
| **Modelo** | Pide los datos (`fetch`), los guarda en un array, los filtra, y envía los nuevos (POST). Sus métodos de red son `async` |
| **Vista** | Pinta la lista, el estado (*"Cargando…"*, errores) y escucha los eventos |
| **Controlador** | Llama al modelo con `await` y, según el resultado, pide a la vista que pinte una cosa u otra |

## 2. El modelo

```js
class Modelo {
    cursos = [];

    async cargar() {
        const r = await fetch("datos/cursos.json");
        if (!r.ok) throw new Error("No se pudieron cargar los cursos (" + r.status + ")");
        this.cursos = await r.json();
    }

    filtrar(nivel) {
        return this.cursos.filter(c => nivel === "" || c.nivel === nivel);
    }
}
```

El modelo **no captura** los errores: los deja salir (`throw`) para que el controlador decida qué enseñar.

---

# 07-B · El controlador espera

## 3. Los tres estados de la pantalla

```js
class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.vista.alFiltrar(nivel => this.vista.pintar(this.modelo.filtrar(nivel)));
        this.iniciar();                         // un constructor no puede ser async
    }

    async iniciar() {
        this.vista.mostrarCargando(true);
        try {
            await this.modelo.cargar();
            this.vista.pintar(this.modelo.cursos);
        } catch (error) {
            this.vista.mostrarError(error.message);
        } finally {
            this.vista.mostrarCargando(false);
        }
    }
}
```

| Estado | Qué ve el usuario |
|---|---|
| **Cargando** | Un mensaje o un indicador; botones desactivados |
| **Datos** | La lista |
| **Error** | Un mensaje claro y, si se puede, un botón *Reintentar* |

**Un constructor no puede ser `async`**: por eso se llama desde él a un método `async iniciar()`.

> ✍️ **Tu turno 1** — En [`catalogo_mvc/`](catalogo_mvc) el modelo y la vista están hechos y el controlador tiene huecos. Complétalo: cargar los cursos al iniciar con *"Cargando…"*, filtrar por nivel y, si falla la carga, mostrar el error con un botón *Reintentar* que vuelva a llamar a `iniciar()`. Para probar el error, cambia el nombre del archivo en el modelo.

---

# 07-C · Guardar en local

## 4. El servidor de pruebas no guarda

Al enviar un POST a `jsonplaceholder`, responde como si lo hubiera guardado, pero al recargar no está. En las prácticas, lo que el usuario cambia (favoritos, inscripciones) se guarda en **`localStorage`**, y los datos de partida se piden al servidor.

```js
// En el modelo
favoritos = new Set(JSON.parse(localStorage.getItem("favoritos")) || []);

alternarFavorito(id) {
    this.favoritos.has(id) ? this.favoritos.delete(id) : this.favoritos.add(id);
    localStorage.setItem("favoritos", JSON.stringify([...this.favoritos]));
}
```

## 5. Enviar con el modelo

```js
async inscribir(datos) {
    const r = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    });
    if (!r.ok) throw new Error("No se pudo enviar la inscripción");
    return r.json();          // { ...datos, id: 101 }
}
```

> 📒
>
> - Solo el **modelo** hace `fetch`; sus métodos son `async` y lanzan los errores.
> - El controlador usa `await` dentro de `try…catch…finally` y pinta: cargando, datos o error.
> - El constructor no puede ser `async` → método `iniciar()`.
> - Lo que el usuario cambia, en `localStorage`.

> ✍️ **Tu turno 2** — Añade a `catalogo_mvc` un botón ☆/★ de favorito en cada curso (guardado en `localStorage`) y una casilla *"Solo favoritos"*. La solución completa está en `catalogo_mvc/solucion/`.

---

## 🎯 Preguntas típicas

- *"¿En qué capa del MVC van las peticiones `fetch`? ¿Por qué?"*
- *"¿Cómo muestras al usuario que los datos se están cargando y que ha habido un error?"*
- *"¿Por qué no se puede usar `await` directamente en el constructor?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Inscripción a cursos
En `catalogo_mvc/solucion/` hay un formulario que inscribe al usuario en un curso: el modelo envía un POST a `jsonplaceholder` con `async` / `await` y guarda la inscripción en `localStorage`; el controlador desactiva el botón mientras se envía y muestra el número de inscripción devuelto o el error. Léelo y prueba a enviarlo sin conexión (F12 → Red → *Sin conexión*).

### Ejercicio 2 · En papel
Indica la capa (modelo, vista o controlador) de cada línea:
1. `const r = await fetch("datos/cursos.json");`
2. `this.estado.textContent = "Cargando…";`
3. `try { await this.modelo.cargar(); } catch (e) { this.vista.mostrarError(e.message); }`
4. `localStorage.setItem("favoritos", JSON.stringify([...this.favoritos]));`
5. `this.lista.addEventListener("click", …)`

---

## ❓ Preguntas

1. ¿Por qué el modelo deja salir los errores en lugar de capturarlos?
2. ¿Qué tres estados tiene que contemplar una pantalla que carga datos?
3. ¿Por qué se guardan los favoritos en `localStorage` y no en el servidor de pruebas?

---

## ✅ Conclusiones

- MVC con datos remotos: modelo `async`, controlador con `await` y `try…catch`, vista que pinta cada estado.
- Siempre: *cargando*, datos y error.
- Lo que el usuario cambia se guarda en `localStorage`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.nivel = "";
        this.vista.alFiltrar(nivel => { this.nivel = nivel; this.refrescar(); });
        this.vista.alReintentar(() => this.iniciar());
        this.iniciar();
    }

    async iniciar() {
        this.vista.mostrarCargando(true);
        try {
            await this.modelo.cargar();
            this.vista.mostrarError("");
            this.refrescar();
        } catch (error) {
            this.vista.mostrarError(error.message);
        } finally {
            this.vista.mostrarCargando(false);
        }
    }

    refrescar() {
        this.vista.pintar(this.modelo.filtrar(this.nivel));
    }
}
```

**Tu turno 2** — solución completa en `catalogo_mvc/solucion/` (modelo con `favoritos` en un `Set`, vista con el botón ☆/★ y la casilla, controlador con `alternarFavorito`).

## 🧭 Soluciones paso a paso

**Ejercicio 1.** En el controlador: `boton.disabled = true` (vista), `const r = await this.modelo.inscribir(datos)` dentro de `try`, `mostrarMensaje("Inscripción nº " + r.id)` y en `finally` se activa el botón. Sin conexión, `fetch` rechaza y se ve el error.

**Ejercicio 2.** 1) Modelo · 2) Vista · 3) Controlador · 4) Modelo · 5) Vista.

**Preguntas.** 1) Porque el modelo no sabe cómo mostrarlo: lo decide el controlador, que pide a la vista el mensaje. 2) Cargando, datos y error. 3) Porque `jsonplaceholder` no guarda nada de verdad; `localStorage` conserva los datos en el navegador.
