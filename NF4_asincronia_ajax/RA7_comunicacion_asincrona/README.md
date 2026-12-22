# RA7 · Comunicación asíncrona entre cliente y servidor

> **Resultado de aprendizaje 7:** desarrolla aplicaciones web dinámicas, reconociendo y aplicando mecanismos de comunicación asíncrona entre cliente y servidor.

Hasta ahora todos los datos estaban dentro de la página. Las aplicaciones reales los piden a un **servidor** mientras el usuario sigue usando la página: el tiempo, una lista de productos, los mensajes nuevos… Eso es la **asincronía**: lanzar una tarea que tarda y seguir trabajando hasta que llega la respuesta.

## Temas del RA

| Tema | Lección |
|---|---|
| Síncrono y asíncrono: callbacks, `setTimeout`, `setInterval` | [01](01_sincrono_y_asincrono) |
| El formato JSON: `stringify` y `parse` | [02](02_json) |
| AJAX con `XMLHttpRequest`: `readyState`, `status`, GET y POST | [03](03_ajax_xmlhttprequest) |
| Promesas: `then`, `catch`, `finally`, `Promise.all` | [04](04_promesas) |
| La API `fetch` | [05](05_fetch) |
| `async` / `await` | [06](06_async_await) |
| Aplicación MVC con datos del servidor | [07](07_mvc_con_fetch) |
| Proyecto final | [08](../08_proyecto_final_nf4) |

## Lecciones

| # | Lección |
|---|---|
| 01 | [Síncrono y asíncrono](01_sincrono_y_asincrono) |
| 02 | [JSON](02_json) |
| 03 | [AJAX con XMLHttpRequest](03_ajax_xmlhttprequest) |
| 04 | [Promesas](04_promesas) |
| 05 | [fetch](05_fetch) |
| 06 | [async / await](06_async_await) |
| 07 | [MVC con fetch](07_mvc_con_fetch) |

## ⚠️ Antes de empezar: abre las páginas con un servidor

Los navegadores **no dejan** que una página abierta con doble clic (`file://`) pida archivos locales con AJAX o `fetch`. Para las lecciones que leen archivos `.json` de la carpeta `datos/`:

- En VS Code, instala la extensión **Live Server**, abre la página y pulsa **Go Live** (abajo a la derecha). La página se abre en `http://127.0.0.1:5500/…`.
- Los ejemplos que piden datos a servicios de Internet (`jsonplaceholder.typicode.com`, `open-meteo.com`) funcionan también con doble clic.

## 📄 Apuntes en PDF

Todo este RA (esta portada y sus lecciones) en un solo PDF: [`RA7_comunicacion_asincrona_apuntes.pdf`](RA7_comunicacion_asincrona_apuntes.pdf).

Para regenerarlo, desde la raíz del repositorio:

```bash
node herramientas/generar-pdf.js NF4_asincronia_ajax/RA7_comunicacion_asincrona
```

Preguntas de repaso de este RA: [`RA7_preguntas.md`](../../repaso/preguntas/NF4/RA7_preguntas.md) ([PDF](../../repaso/preguntas/NF4/RA7_preguntas.pdf)) y, para seguir practicando, [`RA7_mas_preguntas.md`](../../repaso/mas_preguntas/NF4/RA7_mas_preguntas.md) ([PDF](../../repaso/mas_preguntas/NF4/RA7_mas_preguntas.pdf)).
