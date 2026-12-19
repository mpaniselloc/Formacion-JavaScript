# NF2 · RA4 · Parte 07 — Objetos definidos por el usuario, `this` y constructores

Además de los objetos que trae JavaScript (`Math`, `Date`…), puedes **crear los tuyos** para representar cosas reales: un socio, una pista, una reserva. Los datos y lo que se hace con ellos van **juntos**.

- **07-A:** Objetos literales con métodos y `this`.
- **07-B:** Funciones constructoras y `new`.
- **07-C:** `prototype`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 07-A · Objeto literal, métodos y `this`

## 1. Propiedades y métodos

Un objeto tiene **propiedades** (lo que **es** o tiene) y **métodos** (lo que **hace**). Un método es una función guardada en una propiedad.

```js
const alumno = {
    // propiedades
    nombre: "Paco",
    notaTeorica: 7,
    notaPractica: 8.5,

    // método
    notaFinal: function () {
        return (this.notaTeorica + this.notaPractica) / 2;
    },

    // método, forma corta (ES6): hace lo mismo
    presentarse() {
        return "Soy " + this.nombre;
    }
};

console.log(alumno.nombre);           // "Paco"         → propiedad: sin paréntesis
console.log(alumno.presentarse());    // "Soy Paco"     → método: CON paréntesis
console.log(alumno.notaFinal());      // 7.75
```

## 2. Qué es `this`

Dentro de un método, **`this` es el objeto que lo ha llamado**: lo que hay a la izquierda del punto. Es como decir «**mi** nombre»: depende de quién hable.

```js
alumno.presentarse();    // this = alumno → "Soy Paco"
```

Sin `this`, JavaScript buscaría una **variable** llamada `nombre`, no la propiedad.

**Las flechas no tienen `this` propio**, así que no sirven como métodos que lo usen:

```js
const pista = {
    nombre: "Central",
    mal: () => this.nombre,        // ❌ this no es pista
    bien() { return this.nombre; } // ✅
};
console.log(pista.bien());         // "Central"
```

## 3. Añadir, cambiar, borrar y desestructurar

```js
alumno.curso = "2º";          // añade una propiedad
alumno.nombre = "Francisco";  // la cambia
delete alumno.curso;          // la borra

const { nombre, notaTeorica } = alumno;   // saca dos propiedades a dos variables
console.log(nombre, notaTeorica);         // Francisco 7

const copia = { ...alumno, nombre: "Eva" };   // copia con spread, cambiando una propiedad
```

Como los arrays, los objetos se copian **por referencia**: `const b = alumno;` no crea otro alumno.

> 📒
>
> - **Propiedad** = dato; **método** = función del objeto.
> - **`this`** = el objeto que llama al método.
> - En métodos, no uses flechas si necesitas `this`.

> ✍️ **Tu turno 1** — En el hueco 1, crea el objeto `bono` con `titular: "Eva"` y `clases: 10`, y tres métodos:
> 1. `usar()`: resta una clase si quedan; si no, muestra *"Bono agotado"*.
> 2. `recargar(n)`: suma `n` clases.
> 3. `resumen()`: devuelve *"Eva tiene 9 clases"*.
>
> Usa una clase, recarga 5 y muestra el resumen.

---

# 07-B · Funciones constructoras

## 4. El problema: crear muchos iguales

Con literales, 20 socios son 20 objetos escritos a mano. Una **función constructora** es un **molde**: defines una vez cómo es un socio y fabricas los que quieras con `new`.

```js
function Socio(nombre, cuota) {    // por costumbre, en Mayúscula
    this.nombre = nombre;          // this = el objeto nuevo
    this.cuota = cuota;
}

const s1 = new Socio("Juan", 35);
const s2 = new Socio("Olga", 20);

console.log(s1.nombre, s2.nombre);     // Juan Olga
console.log(s1 instanceof Socio);      // true → ¿salió de este molde?
```

Cada objeto creado es una **instancia**.

## 5. Qué hace `new`

1. Crea un objeto vacío `{}`.
2. Hace que `this` apunte a ese objeto.
3. Ejecuta la función, que rellena sus propiedades.
4. Devuelve el objeto (sin `return`).

**Si olvidas `new`**, se ejecuta como una función cualquiera y devuelve `undefined`.

> ✍️ **Tu turno 2** — En el hueco 2, crea el constructor `Pista(nombre, precioHora, cubierta)`. Fabrica tres pistas, guárdalas en un array `pistas` y muestra con `filter` y `map` los nombres de las cubiertas.

---

# 07-C · `prototype`

## 6. Métodos: ¿dentro del constructor o en el prototipo?

```js
function Persona(nombre, pais) {
    this.nombre = nombre;
    this.pais = pais;
    // this.saludar = function () { … }   ← funcionaría, pero se crearía UNA COPIA por objeto
}

// Una sola función, compartida por todas las personas
Persona.prototype.saludar = function () {
    return `Hola, mi nombre es ${this.nombre}.`;
};

const p1 = new Persona("Ana", "España");
const p2 = new Persona("Leo", "México");

console.log(p1.pais);                        // "España"
console.log(p2.saludar());                   // "Hola, mi nombre es Leo."
console.log(p1.saludar === p2.saludar);      // true → es la MISMA función
```

El **prototipo** es un objeto común a todas las instancias. Cuando pides `p2.saludar`, JavaScript mira primero en `p2`; si no está, lo busca en su prototipo. `this` sigue siendo `p2`, porque es quien llama.

| | Dentro del constructor | En `prototype` |
|---|---|---|
| Copias en memoria | **Una por objeto**: 1000 objetos, 1000 funciones | **Una** para todos |
| ¿Cambiarlo afecta a los ya creados? | No | Sí |
| Recomendado para | Propiedades | **Métodos** |

## 7. Las tres formas de crear objetos

| Forma | Ejemplo | Cuándo |
|---|---|---|
| **Literal** | `const a = { nombre: "Eva" };` | Un objeto único |
| **Función constructora** | `const a = new Socio("Eva", 35);` | Varios iguales (código anterior a ES6) |
| **Clase** | `class Socio { … }` + `new Socio("Eva", 35)` | Varios iguales: **la forma moderna** (Parte 08) |

> 📒
>
> - Constructor = **molde**; `new` fabrica **instancias**.
> - Propiedades en el constructor, **métodos en `prototype`** (una sola copia).
> - Las clases hacen lo mismo por dentro, con una escritura más clara.

> ✍️ **Tu turno 3** — En el hueco 3:
> 1. Añade al prototipo de `Pista` un método `precio(horas)` que devuelva el total, con un 20 % más si es cubierta.
> 2. Pruébalo con dos pistas distintas.
> 3. Comprueba con `===` que las dos comparten el método.

---

## 🎯 Preguntas típicas

- *"Explica qué es un objeto definido por el usuario y para qué se utiliza."*
- *"Cita y explica las formas de crear objetos: literales, funciones constructoras y clases."*
- *"¿Cuál es la ventaja de definir `saludar` en el `prototype`?"* → una sola copia en memoria, compartida.
- *"¿A qué se refiere `this` en este código?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Ficha de alumno — `ej1_alumno.html`
Objeto literal con nombre y un **array** de notas, y los métodos `media()`, `calificacion()` (*Suspenso* / *Aprobado* / *Notable* / *Sobresaliente*) y `anadirNota(n)`, que solo admite de 0 a 10. Un `input` y un botón añaden notas y la ficha se actualiza.

### Ejercicio 2 · Carrito con constructora — `ej2_carrito.html`
Constructor `Producto(nombre, precio, cantidad)` con un método `subtotal()` en el prototipo. Crea 4 productos en un array y muestra una tabla con los subtotales y el total, usando `reduce`.

### Ejercicio 3 · En papel
```js
function Coche(marca) { this.marca = marca; this.km = 0; }
Coche.prototype.viajar = function (km) { this.km += km; return this.km; };
const a = new Coche("Seat");
const b = new Coche("Fiat");
const c = a;
a.viajar(100);
c.viajar(50);
console.log(a.km, b.km, c.marca, a === c);
```

---

## 🧪 Experimentos

1. Quita `this.` de `this.nombre` en el método `presentarse` → `ReferenceError: nombre is not defined` (o un valor inesperado si existe una variable global con ese nombre).
2. `const s = Socio("Ana", 20); console.log(s);` sin `new` → `undefined`.
3. `console.log(alumno.presentarse);` sin paréntesis → muestra la **función**, no su resultado.

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre una propiedad y un método?
2. ¿Qué vale `this` dentro de un método?
3. ¿Qué cuatro cosas hace `new`?
4. ¿Por qué los métodos van mejor en `prototype`?
5. ¿Por qué no conviene una función flecha como método?

---

## ✅ Conclusiones

- Un objeto agrupa **datos y comportamiento**; `this` es el objeto que llama.
- **Literal** para uno; **constructor + `new`** (o clase) para muchos.
- Método en `prototype` = **una sola copia** para todas las instancias.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
const bono = {
    titular: "Eva",
    clases: 10,
    usar() {
        if (this.clases > 0) {
            this.clases--;
        } else {
            console.log("Bono agotado");
        }
    },
    recargar(n) { this.clases += n; },
    resumen() { return this.titular + " tiene " + this.clases + " clases"; }
};
bono.usar();
bono.recargar(5);
console.log(bono.resumen());   // Eva tiene 14 clases
```

**Tu turno 2**
```js
function Pista(nombre, precioHora, cubierta) {
    this.nombre = nombre;
    this.precioHora = precioHora;
    this.cubierta = cubierta;
}
const pistas = [
    new Pista("Central", 10, true),
    new Pista("Norte", 8, false),
    new Pista("Sur", 8, true)
];
console.log(pistas.filter(p => p.cubierta).map(p => p.nombre));   // ["Central", "Sur"]
```

**Tu turno 3**
```js
Pista.prototype.precio = function (horas) {
    const total = this.precioHora * horas;
    return this.cubierta ? total * 1.2 : total;
};
console.log(pistas[0].precio(2));                      // 24
console.log(pistas[1].precio(2));                      // 16
console.log(pistas[0].precio === pistas[1].precio);    // true
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Los métodos usan `this.notas`, y `calificacion()` llama a `this.media()`: un método puede usar otro del mismo objeto. Ver `ej1_alumno.html`.

**Ejercicio 2.** `productos.reduce((acc, p) => acc + p.subtotal(), 0)`.

**Ejercicio 3.** `150 0 "Seat" true`. `c` es **el mismo** objeto que `a`, así que suman 100 + 50; `b` es otra instancia con su propio `km`.

**Preguntas.** 1) La propiedad guarda un dato; el método, una función. 2) El objeto que lo llama. 3) Crea un objeto vacío, apunta `this` a él, ejecuta la función y lo devuelve. 4) Hay una sola copia para todas las instancias: ahorra memoria. 5) Porque no tiene `this` propio.
