# Aprende · aprender, no estudiar

Tu app para aprender ADE y negocios, neurociencia y a hablar mejor, en 10 minutos al día. Funciona en el navegador del ordenador (Chrome o Edge) y en el móvil, y se instala como una app. Es tuya: no depende de Claude ni de ninguna suscripción.

Versión **27** (9 de diciembre de 2026).

---

## 1. Qué hay dentro

**Inicio (la rueda).** Tiene cinco posiciones y dos estilos, clásica y paneles (se cambia con el botón de la rueda o en Ajustes). Tocar el apartado que ya está elegido te lleva a su contenido.

| Posición | Qué hace |
|---|---|
| 01 Lección | La lección que toca en cada estudio, más «Solo tengo 5 minutos», «Ver el cerebro» y «Recordar lo estudiado» |
| 02 Reformula | Las lecciones pendientes de explicar con tus palabras, y un repaso de algo ya aprendido |
| 03 Índice ADE | Los 9 módulos y sus lecciones |
| 04 Índice Neurociencia | Fundamentos, Leer un escáner y Cómo se ve en el cerebro |
| 05 Racha y premios | Racha de días, calendario y tu cafetería |

**Los estudios.** Cada uno avanza por su cuenta.

- **ADE y negocios.** Tiene 62 lecciones en 9 módulos:
  1. Economía de la empresa (13)
  2. Microeconomía (3)
  3. Macroeconomía (3)
  4. Contabilidad (8)
  5. Legal y fiscal (8)
  6. Finanzas de la empresa (6)
  7. Mercados e inversión (9)
  8. Marketing (5)
  9. Voz y frases (7). Se abre en cuanto terminas la primera lección de ADE.
- **Neurociencia.** Tiene 30 lecciones:
  - **Fundamentos** (15).
  - **Leer un escáner** (5): TAC, resonancia, resonancia funcional, EEG y PET. Se abre al terminar la lección 8.
  - **Cómo se ve en el cerebro** (10 casos): ansiedad, depresión, adolescencia, TDAH, tumores, alzhéimer, cannabis y alcohol, sexo, soledad y calma. Se abren al terminar el escáner, en el orden que quieras. Las imágenes son esquemas dibujados, no escáneres reales, y cada lección tiene un botón a fotos reales en Wikimedia.

**Cada lección tiene estos pasos:**
1. **Aprende:** idea clave, puntos, ejemplos según tu perfil, animación o visor, y dudas.
2. **Test de 7 preguntas:** las falladas vuelven a salir al final. En ADE, 25 lecciones tienen ejercicios de cálculo.
3. **Reformula:** lo explicas con tus palabras y una araña marca lo que está bien y lo que falla.
4. **Simulador**, en las lecciones ★: un caso de trabajo real. Hay 49 en total, uno por cada lección ★.

**Recordar.** Es un juego de tarjetas (enfoca la pista, verdadero o falso, ordenar letras). Las que más se te olvidan salen antes.

**Repaso obligatorio.** Los 3 últimos días de cada mes, la app se bloquea hasta que haces 2 rondas de Recordar por estudio. En abril, agosto y diciembre, en su lugar, hay un repaso de 4 meses con 5 rondas. Al terminarlo sale la nube. Si alguna vez te quedas atascada, toca 5 veces el logo «APRENDE» de la pantalla de bloqueo.

**Premios.** Cada paso da XP, y las XP son monedas para decorar tu cafetería en 3D y abrir sobres de cartas.

**Ajustes:**
- La carpeta **Notas**.
- Tu perfil y el tiempo al día (si eliges 5 minutos, el botón principal es «Hoy, 5 minutos»).
- El estilo de la rueda.
- La copia de seguridad.
- Tu cuenta de Google.
- La corrección con IA (opcional).

---

## 2. Cómo se guarda tu progreso

1. **En el dispositivo:** cada cambio se guarda al momento, sin internet.
2. **En tu Google Drive** (recomendado): móvil y ordenador comparten el progreso. Se guarda en una carpeta oculta de la app, que no se ve entre tus archivos y que solo puede leer la app. Ver el apartado 4.
3. **Copia de seguridad:** en Ajustes > Descargar copia. Guárdala en Drive o en el ordenador; con «Restaurar copia» la recuperas.

---

## 3. Publicarla gratis en GitHub Pages (una sola vez, unos 20 minutos)

### Paso 1 · Crear el repositorio

1. Crea una cuenta en <https://github.com> si no la tienes.
2. Arriba a la derecha, pulsa **+ › New repository**.
3. Nombre: `aprende`. Márcalo como **Public**: GitHub Pages es gratis en repositorios públicos. El código se puede ver, pero tu progreso no, porque vive en tu dispositivo y en tu Drive.
4. Pulsa **Create repository**.

### Paso 2 · Subir los archivos

GitHub, desde la web, solo deja subir **100 archivos de cada vez**, y la app tiene unos 160. Tienes dos formas.

**Opción A: GitHub Desktop (la más fácil, sin límite).**
1. Instala GitHub Desktop: <https://desktop.github.com>.
2. Haz **File › Clone repository** con tu repositorio `aprende`.
3. Copia dentro de esa carpeta **todo el contenido** de la carpeta `aprende` del zip. Copia lo que hay dentro, no la carpeta en sí.
4. Escribe un resumen (por ejemplo «Versión 27») y pulsa **Commit to main** y luego **Push origin**.

**Opción B: desde la web, en tres tandas.**
1. En el repositorio, pulsa **Add file › Upload files**. Arrastra todo **menos la carpeta `img`** y pulsa **Commit changes**.
2. Pulsa **Add file › Create new file**. Escribe como nombre `img/cartas/leeme.txt`, pon cualquier texto y pulsa **Commit**. Así se crea la carpeta.
3. Entra en `img › cartas` y pulsa **Add file › Upload files**. Arrastra las cartas **c01 a c60** y pulsa **Commit**.
4. Repite con **c61 a c107**.

> Si ya tenías una versión anterior subida, sube encima: los archivos con el mismo nombre se sustituyen.

### Paso 3 · Activar la web

1. Ve a **Settings › Pages**.
2. En «Branch» elige `main` y la carpeta `/ (root)`, y pulsa **Save**.
3. Espera 1 o 2 minutos. Tu app estará en `https://TU-USUARIO.github.io/aprende/`.

### Paso 4 · Instalarla

- **Windows (Chrome o Edge):** pulsa el icono de instalar en la barra de direcciones.
- **Android (Chrome):** abre el menú ⋮ y elige «Añadir a pantalla de inicio» o «Instalar app».
- **iPhone (Safari):** pulsa Compartir y elige «Añadir a pantalla de inicio».

---

## 4. Guardar en Google Drive: crear tu «ID de cliente» (gratis, una vez)

Es **gratis**: no hace falta tarjeta ni cuenta de facturación. La app solo guarda un archivo pequeño en tu Drive, que cuenta dentro de tus 15 GB gratuitos.

1. Entra en <https://console.cloud.google.com> con tu Gmail y acepta las condiciones.
2. **Crea un proyecto:** arriba, en el selector de proyectos, pulsa **Proyecto nuevo**. Nombre: `Aprende`. Pulsa **Crear** y selecciónalo.
3. **Activa la API de Drive:** en el menú ☰ ve a **APIs y servicios › Biblioteca**, busca **Google Drive API** y pulsa **Habilitar**.
4. **Configura la pantalla de acceso:** en el menú ☰ ve a **Google Auth Platform** y pulsa **Empezar** (Get started).
   - Información de la app: nombre `Aprende` y tu correo de asistencia.
   - Público: **Externo**.
   - Información de contacto: tu correo.
   - Acepta la política y pulsa **Crear**.
5. **Añádete como usuaria de prueba:** en **Google Auth Platform › Público** (Audience), deja el estado en **Prueba** (Testing). En «Usuarios de prueba» pulsa **Añadir usuarios** y escribe tu Gmail. Si usas otra cuenta en el móvil, añádela también.
6. *(Opcional)* En **Acceso a datos** (Data access), pulsa **Añadir o quitar permisos** y marca `.../auth/drive.appdata`. Es un permiso «no sensible»: solo deja a la app usar su propia carpeta oculta.
7. **Crea el cliente:** en **Google Auth Platform › Clientes**, pulsa **Crear cliente**.
   - Tipo: **Aplicación web**. Nombre: `Aprende web`.
   - **Orígenes autorizados de JavaScript** › Añadir URI: `https://TU-USUARIO.github.io`. Va sin barra final y **sin** `/aprende`.
   - Pulsa **Crear**.
8. **Copia el «ID de cliente»**, que termina en `.apps.googleusercontent.com`. El «secreto del cliente» **no** hace falta: no lo pegues en ningún sitio.
9. **Pégalo en la app.** En GitHub abre `js/config.js`, pulsa el lápiz ✏️ y pega el ID entre las comillas:
   `export const GOOGLE_CLIENT_ID = '1234567890-abc.apps.googleusercontent.com';`
   Pulsa **Commit changes**. Google puede tardar desde unos minutos hasta unas horas en activar el origen.
10. **Entra:** en la app, ve a **Ajustes › Tu cuenta › Entrar con Google**. Saldrá «Google no ha verificado esta app». Es normal, porque es tuya y está en modo prueba: pulsa **Continuar** y acepta. Haz lo mismo en el móvil y todo se junta solo.

**Para saber:**
- Por seguridad, la sesión dura 1 hora. Cuando caduca, la app sigue guardando en el dispositivo; pulsa «Reconectar» y se sube todo.
- En modo prueba solo pueden entrar las cuentas que añadiste como usuarias de prueba (hasta 100).
- Google borra los clientes que no se usan en 6 meses (avisa por correo 30 días antes). Usando la app de vez en cuando no pasa.
- Si sale `origin_mismatch`, el origen del paso 7 no coincide con la dirección de tu web: revísalo.

---

## 5. Corrección con IA (opcional, de pago por uso)

Sin nada más, la app corrige tus reformulaciones buscando las ideas clave de cada lección. Si quieres que corrija Claude:

1. Consigue una clave en <https://console.anthropic.com>. Se paga por uso.
2. Pégala en **Ajustes › Corrección con IA**.

La clave se guarda solo en ese dispositivo.

---

## 6. Archivos

| Archivo o carpeta | Qué es |
|---|---|
| `index.html`, `manifest.webmanifest`, `sw.js` | Página, datos para instalarla y funcionamiento sin internet. **Sube la versión en `sw.js` cada vez que cambies algo** |
| `icon.svg`, `icon-*.png`, `apple-touch-icon.png`, `favicon-32.png` | Icono de la app |
| `css/app.css` | Diseño |
| `js/app.js` | Toda la interfaz |
| `js/store.js`, `js/sync.js`, `js/config.js` | Guardado, sincronización con Google Drive y tu ID de cliente |
| `js/content/ade*.js`, `eco.js`, `legal.js` | Contenido de ADE (`adesims.js`: simuladores) |
| `js/content/neuro*.js` | Contenido de Neurociencia (`neurosims.js`: simuladores) |
| `js/content/voz.js`, `js/voz.js`, `js/vozui.js` | Voz y frases |
| `js/content/extra.js`, `terms.js`, `recall.js` | Preguntas 6 y 7 de cada test, analizador y tarjetas de Recordar |
| `js/scan.js`, `anims.js`, `brain.js` | Visor de escáneres, animaciones y cerebro 3D |
| `js/cafe*.js`, `img/cartas/` | Cafetería y cartas |
| `js/repaso.js`, `recall.js`, `recplay.js` | Repaso obligatorio y juego Recordar |
| `.nojekyll` | Le dice a GitHub que sirva los archivos tal cual |

---

## 7. Avisos honestos

- El contenido es para aprender, no es asesoramiento legal, fiscal ni financiero. Las cifras de España son de 2026: revísalas cada año.
- Las imágenes del cerebro son esquemas. Los casos muestran promedios de estudios y no sirven para diagnosticar.
- El micrófono de Voz y frases necesita https (GitHub Pages lo es) y la transcripción funciona en Chrome y Edge. Puede pasar por alto los «eh» y «mm» cortos.
