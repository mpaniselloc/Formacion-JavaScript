# NF2 · RA4 · Parte 08 — Clases

Una **clase** es la forma moderna (ES6) de hacer moldes de objetos. Hace lo mismo que la función constructora con `prototype`, pero todo queda **junto, ordenado y fácil de leer**.

- **08-A:** `class`, `constructor` y métodos.
- **08-B:** `static`: lo que pertenece a la clase.
- **08-C:** Propiedades privadas `#`, `get` y `set`.
- **08-D:** Herencia: `extends` y `super`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 08-A · Crear una clase

## 1. Las piezas

```js
class Socio {
    // Se ejecuta solo al hacer new: inicializa las propiedades
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    // Métodos: sin la palabra function y sin comas entre ellos
    esMayor() {
        return this.edad >= 18;
    }

    presentarse() {
        return `Hola, me llamo ${this.nombre} y tengo ${this.edad} años.`;
    }
}

const eva = new Socio("Eva", 45);      // instancia
console.log(eva.presentarse());        // Hola, me llamo Eva y tengo 45 años.
console.log(eva.esMayor());            // true
```

| Pieza | Qué es |
|---|---|
| `class Socio` | El **molde**. El nombre, en Mayúscula |
| `constructor()` | Método especial que se ejecuta **automáticamente** con `new` |
| `this.nombre` | Propiedad de **cada** objeto |
| `esMayor()` | Método, compartido por todos (va al prototipo) |
| `eva` | **Instancia** u objeto |

Para usar un método desde otro de la misma clase: `this.esMayor()`.

## 2. Clase frente a función constructora

| | Función constructora | Clase |
|---|---|---|
| Métodos | Aparte, en `Socio.prototype` | Dentro de la clase |
| Sin `new` | Falla en silencio (`undefined`) | Da `TypeError` y lo ves enseguida |
| Hoisting | Se puede usar antes | **No**: hay que declararla antes |
| Privadas, herencia | Más complicado | `#` y `extends` |

> ✍️ **Tu turno 1** — En el hueco 1, crea la clase `Alumno` con `nombre`, `notaTeorica` y `notaPractica`, y los métodos:
> 1. `notaFinal()`: la media.
> 2. `resultado()`: *"Aprobado"* si la nota final es 5 o más, y *"Suspendido"* si no. Usa `notaFinal()`.
>
> Crea dos alumnos, guárdalos en un array y recórrelo mostrando nombre, nota y resultado.

---

# 08-B · `static`

## 3. De la clase, no de cada objeto

Una propiedad o método `static` pertenece a la **propia clase**: hay **una sola copia** y se usa con el nombre de la clase, **sin `new`**. El nombre de una pista es de cada pista; el **número total de pistas** es del club.

```js
class PistaPadel {
    static totalPistas = 0;            // una sola, compartida
    static PRECIO_HORA = 12;           // valor fijo para todas

    constructor(nombre) {
        this.nombre = nombre;          // una por objeto
        PistaPadel.totalPistas++;      // cada new suma uno
    }

    static precio(horas) {             // método estático: no necesita ningún objeto
        return horas * PistaPadel.PRECIO_HORA;
    }
}

const central = new PistaPadel("Central");
const norte = new PistaPadel("Norte");

console.log(PistaPadel.totalPistas);   // 2          ✅ se pide a la clase
console.log(central.totalPistas);      // undefined  ❌ el objeto no la tiene
console.log(PistaPadel.precio(2));     // 24
```

Ya usabas métodos estáticos: `Math.round()`, `Number.isInteger()` o `Object.keys()` se llaman sobre la clase.

---

# 08-C · Privadas, `get` y `set`

## 4. El problema

Si todo es público, cualquiera puede poner un valor absurdo: `cuenta.saldo = -999`. Con `#` la propiedad es **privada**: solo se puede usar **dentro de la clase**.

```js
class CuentaBancaria {
    #saldo = 100;                      // privada: se declara arriba, con #

    get saldo() {                      // getter: para LEER
        return this.#saldo;
    }

    set saldo(valor) {                 // setter: para ESCRIBIR, con control
        if (valor < 0) {
            console.log("El saldo no puede ser negativo");
            return;
        }
        this.#saldo = valor;
    }

    ingresar(cantidad) {
        if (cantidad > 0) { this.#saldo += cantidad; }
    }
}

const cuenta = new CuentaBancaria();
console.log(cuenta.saldo);      // 100  → usa el getter: SIN paréntesis
cuenta.ingresar(500);
cuenta.saldo = -50;             // usa el setter → "El saldo no puede ser negativo"
console.log(cuenta.saldo);      // 600
// cuenta.#saldo                // ❌ SyntaxError: es privada
```

- **`get`**: se lee como una propiedad, pero ejecuta código.
- **`set`**: se asigna como una propiedad, y puede **validar** antes de guardar.
- Si solo hay `get`, la propiedad es de **solo lectura**.

A esto se le llama **encapsulación**: el objeto protege sus datos y decide cómo se usan.

> 📒
>
> - **`static`** → de la clase: `Clase.algo`.
> - **`#algo`** → privado: solo dentro de la clase.
> - **`get` / `set`** → leer y escribir con control, **sin paréntesis** al usarlos.

> ✍️ **Tu turno 2** — En el hueco 2, crea la clase `Bono`:
> 1. Privada `#clases`, que se recibe en el constructor, y pública `titular`.
> 2. Estática `creados`, que cuente cuántos bonos se han hecho.
> 3. `get clases()` y un método `usar()` que no permita bajar de 0.
>
> Crea dos bonos, usa uno y muestra sus clases y el total de bonos creados. ¿Qué pasa con `bono1.clases = 50`?

---

# 08-D · Herencia

## 5. Una clase a partir de otra

Un socio VIP **es un** socio, con algo más. Con `extends`, la clase hija recibe todas las propiedades y métodos de la madre y añade o cambia lo suyo.

```js
class Persona {
    constructor(nombre) { this.nombre = nombre; }
    saludar() { return "Hola, soy " + this.nombre; }
}

class Monitor extends Persona {
    constructor(nombre, deporte) {
        super(nombre);                 // llama al constructor de Persona: OBLIGATORIO y lo primero
        this.deporte = deporte;
    }

    saludar() {                        // sobrescribe el método de la madre…
        return super.saludar() + " y enseño " + this.deporte;   // …y lo aprovecha
    }
}

const pol = new Monitor("Pol", "pádel");
console.log(pol.saludar());              // Hola, soy Pol y enseño pádel
console.log(pol instanceof Persona);     // true → un Monitor también es una Persona
```

`super(…)` llama al constructor de la madre; `super.metodo()`, a uno de sus métodos. Si usas `this` antes de `super()`, da `ReferenceError`.

> ✍️ **Tu turno 3** — En el hueco 3, con la clase `Reserva` que ya tienes, crea `ReservaVIP`, que la extiende:
> 1. Recibe también `descuento` (en %).
> 2. Sobrescribe `total()` para aplicar el descuento sobre `super.total()`.
>
> Compara el total de las dos con los mismos datos.

---

## 🎯 Preguntas típicas

- *"¿Qué es una clase? Escribe una con dos propiedades y un método, y crea una instancia."*
- *"¿Qué imprime `PistaPadel.totalPistas`? ¿Y `central.totalPistas`? ¿Por qué?"*
- *"¿Para qué sirven `get` y `set`? ¿Qué significa la `#`?"*
- *"Compara clases, funciones con `prototype` y objetos literales."*

---

## 📝 Ejercicios

### Ejercicio 1 · Liga de jugadores — `ej1_jugadores.html`
Clase `Jugador` (nombre, partidos ganados y perdidos) con `get porcentaje()` y `ganar()`/`perder()`. Muestra una tabla con 4 jugadores ordenada por porcentaje, con botones para sumar una victoria o una derrota.

### Ejercicio 2 · Hucha — `ej2_hucha.html`
Clase `Hucha` con `#ahorro` y un array privado `#movimientos`. Métodos `meter(cantidad)` y `sacar(cantidad)`, que validan y guardan el movimiento. La página muestra el saldo y el historial.

### Ejercicio 3 · Tipos de cuota — `ej3_cuotas.html`
Clase `Cuota` (nombre, precio mensual) con `precioAnual()`. Clases hijas `CuotaJoven` (25 % menos) y `CuotaFamiliar` (añade 10 € por cada familiar al mes). Crea una de cada, guárdalas en un array y recórrelo llamando a `precioAnual()` en todas.

---

## 🧪 Experimentos

1. `Socio("Ana", 20)` sin `new` → `TypeError: Class constructor Socio cannot be invoked without 'new'`.
2. Usa una clase **antes** de declararla → `ReferenceError: Cannot access 'X' before initialization`. Las clases no se elevan como las funciones.
3. Quita `super(nombre)` de `Monitor` → `ReferenceError: Must call super constructor in derived class…`.

---

## ❓ Preguntas

1. ¿Cuándo se ejecuta el `constructor`?
2. ¿Qué diferencia hay entre una propiedad normal y una `static`?
3. ¿Para qué sirve que una propiedad sea privada?
4. ¿Cómo se llama a un getter?
5. ¿Qué hace `super()`?

---

## ✅ Conclusiones

- **Clase** = molde; **`constructor`** inicializa; **`new`** crea instancias.
- **`static`** es de la clase; **`#`** es privado; **`get`/`set`** controlan el acceso.
- **`extends`** hereda y **`super`** llama a la clase madre.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
class Alumno {
    constructor(nombre, notaTeorica, notaPractica) {
        this.nombre = nombre;
        this.notaTeorica = notaTeorica;
        this.notaPractica = notaPractica;
    }
    notaFinal() { return (this.notaTeorica + this.notaPractica) / 2; }
    resultado() { return this.notaFinal() >= 5 ? "Aprobado" : "Suspendido"; }
}
const alumnos = [new Alumno("Toni", 8, 9), new Alumno("Laura", 3, 5)];
for (let al of alumnos) {
    console.log(al.nombre, al.notaFinal().toFixed(2), al.resultado());
}
// Toni 8.50 Aprobado · Laura 4.00 Suspendido
```

**Tu turno 2**
```js
class Bono {
    #clases;
    static creados = 0;
    constructor(titular, clases) {
        this.titular = titular;
        this.#clases = clases;
        Bono.creados++;
    }
    get clases() { return this.#clases; }
    usar() {
        if (this.#clases > 0) { this.#clases--; }
    }
}
const bono1 = new Bono("Eva", 10);
const bono2 = new Bono("Leo", 5);
bono1.usar();
console.log(bono1.clases, bono2.clases, Bono.creados);   // 9 5 2
bono1.clases = 50;             // no hay setter: se ignora (en modo estricto, TypeError)
console.log(bono1.clases);     // 9
```

**Tu turno 3**
```js
class Reserva {
    constructor(horas, precioHora) {
        this.horas = horas;
        this.precioHora = precioHora;
    }
    total() { return this.horas * this.precioHora; }
}
class ReservaVIP extends Reserva {
    constructor(horas, precioHora, descuento) {
        super(horas, precioHora);
        this.descuento = descuento;
    }
    total() { return super.total() * (1 - this.descuento / 100); }
}
console.log(new Reserva(2, 12).total(), new ReservaVIP(2, 12, 25).total());   // 24 18
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `porcentaje` es un getter: se calcula cada vez a partir de los partidos, así nunca se queda desfasado. Ver `ej1_jugadores.html`.

**Ejercicio 2.** Los métodos devuelven `true` o `false` según si la operación era válida. El getter `movimientos` devuelve una **copia** (`[...this.#movimientos]`) para que nadie modifique el array interno.

**Ejercicio 3.** El bucle llama a `precioAnual()` sin preguntar de qué tipo es cada cuota: cada objeto usa **su** versión. A eso se le llama **polimorfismo**.

**Preguntas.** 1) Automáticamente, al hacer `new`. 2) La normal es de cada objeto; la `static`, única y de la clase. 3) Para que solo la clase pueda cambiarla, con sus validaciones. 4) Como una propiedad, sin paréntesis. 5) Llama al constructor de la clase madre.
