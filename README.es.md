<p align="center"><img src="static/icons/app-256.png" width="112" alt="Logo de Ondari"></p>

<h1 align="center">Ondari</h1>

<p align="center"><b>Claude, ChatGPT y otras IA en una misma mesa, en tu propia computadora.</b><br>
Gratis para uso no comercial · App de escritorio pensada para Windows · Español / English</p>

<p align="center"><a href="README.md">Read in English</a></p>

> **Versión preliminar (0.16).** Ondari está en pruebas públicas. Funciona y se usa a diario, pero puede tener
> detalles por pulir y cambios antes de la 1.0. Por favor [reporta los problemas](CONTRIBUTING.md#reporting-a-problem).
>
> Ondari se llamaba **Round Table** antes de la 0.14. Al actualizar, tus proyectos se mueven solos.

---

Ondari es una app local donde **varias IA trabajan juntas en tus proyectos, contigo como parte del equipo**.
Preguntas una vez: las IA responden por turnos, leen las respuestas de las demás, las amplían o las cuestionan, y te
preguntan cuando una decisión te toca a ti. Pueden leer tu código, y editarlo si se lo permites.

Funciona con las **suscripciones que ya tienes**. Ondari usa la herramienta de línea de comandos oficial de cada
empresa, **Claude Code** y **Codex**, con la sesión de tus propias cuentas de Claude y ChatGPT. No necesitas claves de API.

<p align="center"><img src="docs/images/screenshot-main-es-light.png" width="860" alt="Una mesa redonda donde Claude y ChatGPT responden por turnos"></p>

## Funciones

**Trabajo en conjunto**
- **Mesas redondas** con varios modos: *Mesa redonda* (por turnos), *Independiente*, *Debate*, *Trabajo en equipo*
  (una planea, cada una hace su parte, otra une todo), *Respuesta rápida* y *Solo el primer asiento*, más una
  respuesta final combinada opcional.
- **Todas las IA son iguales.** Por defecto se turnan para empezar, ronda tras ronda (también en debates, respuestas
  rápidas y Trabajo en equipo). En Configuración puedes cambiarlo a orden al azar o al orden fijo de los asientos, y
  con **@menciones** eliges exactamente quién responde.
- **Respuestas rápidas**: las preguntas simples ("¿cómo va?", "¿qué falta?") reciben una respuesta corta de una sola
  IA; el trabajo de verdad sigue yendo a toda la mesa.
- **Tú eres parte del equipo**: define tu rol (gerente de proyecto, desarrollador, diseñador, tester, experto del
  dominio, aprendiz…). Las IA se adaptan, te preguntan lo que te toca decidir y te asignan **tareas** que marcas en el
  Resumen general.
- **Decisiones**: cuando una decisión es tuya, las IA preguntan con tarjetas de opciones; la mesa se pausa, y tus
  respuestas quedan como decisiones que todas las rondas siguen.
- **Escribe mientras trabajan**: envía un mensaje cuando quieras; la siguiente IA lo lee. **Detener** termina la ronda
  después de la respuesta actual.

**Tus proyectos**
- **Proyectos** con instrucciones generales (para todos), instrucciones del proyecto, roles del equipo, archivos de
  conocimiento, carpetas de código vinculadas y un **Resumen general** (resumen, funciones, decisiones, tus tareas).
- **Trabaja en tus repositorios**: las IA leen y buscan en tus archivos. Para cada IA eliges *Solo lectura*, *Editar
  archivos* o *Editar + compilar y probar* (con los comandos que permitas). Nunca hacen commit.
- **Commits desde la app**: elige archivos, mira los cambios, escribe el mensaje o deja que una IA lo sugiera, y
  opcionalmente haz push.
- **Imágenes y documentos**: pega o arrastra capturas, PDF, Word, Excel y PowerPoint. Las IA ven las imágenes y leen
  los documentos, y tú decides si cada uno entra al proyecto. Los PDF se abren en una vista previa, y las imágenes del
  proyecto que menciona una IA aparecen en miniatura. **🎨** le pide a una IA que cree una imagen.
- **IA activadas o no** por proyecto o por mesa: un proyecto, o solo una mesa, puede ser solo para personas.
- **Nunca pierdes tu trabajo**: los datos viven en una carpeta fija de tu usuario, y cada proyecto guarda una copia
  oculta `.ondari` en su propia carpeta (fuera de Git). **Continuar en Claude Code / Codex** abre una terminal que
  sigue donde se quedó la mesa.

**Desde cualquier lugar**
- **Tu teléfono**: usa Ondari desde Android o iPhone mientras tu computadora trabaja en casa, instalado desde el
  navegador como una app, con notificaciones. Una clave de recuperación devuelve el acceso si el teléfono pierde la
  vinculación, y una pantalla clara dice qué revisar cuando no llega a tu computadora. Ver [Teléfono](docs/phone.md).
- **Invitados**: comparte una mesa o todo un proyecto con un enlace privado, por una hora, un día, una semana o de
  forma permanente. Los invitados empiezan en **solo lectura**; tú apruebas si pueden participar o ver los archivos,
  y las IA solo les responden cuando tú lo indicas. Quien tenga Ondari lo sigue en **Compartido conmigo**, con una
  copia para leer sin conexión si lo permites. Ver [Invitados](docs/guests.md).
- **Compañeros de equipo**: un rol de invitado para trabajar juntos en un proyecto. Un compañero inicia rondas con
  las IA (hasta un límite diario), recibe sus propias tareas, lee el código (solo lectura) y te pide hacer commit; tu
  computadora y tus planes siguen al mando.
- **Notas entre mesas**: las mesas de un proyecto se dejan notas cortas, para que una decisión en una llegue a las
  demás. **Respaldar repositorio** guarda el historial de Git del proyecto en una carpeta que elijas, para proyectos
  que no van a GitHub.
- **Conexiones**: abres cada forma de entrar a mano (Tailscale, misma Wi-Fi, otras redes privadas, o una dirección
  pública con Tailscale Funnel, Cloudflare, ngrok o una que configures tú), por separado para tus dispositivos
  y para invitados, con cierre automático opcional.

**Y además**
- **Importa** exportaciones de ChatGPT y Claude, proyectos de otro Ondari (o Round Table) o cualquier carpeta existente.
- **Más IA**: Google Gemini (tu cuenta de Google con Antigravity, o una clave de API), modelos locales gratis
  (Ollama, LM Studio) y servicios de API (OpenRouter, Mistral, Groq, DeepSeek, xAI, cualquier API compatible con OpenAI).
- **Español / English**, claro / oscuro, según tu sistema por defecto.
- **Aviso de actualizaciones** cuando sale una versión nueva, y un `Ondari.exe` para Windows compilado y probado por
  GitHub en cada versión.

## Cómo usa tus suscripciones

Las apps de escritorio y web de Claude y ChatGPT no se pueden controlar desde otros programas. Ondari usa en su
lugar la **herramienta de línea de comandos oficial** de cada empresa, que inicia sesión con la misma cuenta:

| Asiento | Herramienta | Inicia sesión con |
|---|---|---|
| Claude | Claude Code (`claude`) | tu cuenta de Claude (un plan que incluya Claude Code) |
| ChatGPT | Codex (`codex`) | tu cuenta de ChatGPT (un plan que incluya Codex) |
| Gemini *(opcional, experimental)* | Antigravity CLI (`agy`) | tu cuenta de Google |

Las respuestas cuentan dentro de los límites de uso de tu plan, según los términos vigentes de cada proveedor.
Ondari oculta a estas herramientas las variables de claves de API (`ANTHROPIC_API_KEY`, `OPENAI_API_KEY`,
`GEMINI_API_KEY`…) para que no puedan pasar a cobro por uso. Los agentes de código gastan más límite que un chat
normal; las respuestas rápidas y apagar un asiento ayudan con las preguntas cotidianas.

> **Lo que Ondari no es:** no se conecta a tus chats de claude.ai o chatgpt.com ni automatiza sus apps.
> Las importaciones son copias puntuales de tus exportaciones de datos.

## Instalación (Windows)

1. Instala **Node.js LTS** desde [nodejs.org](https://nodejs.org/) y **Git** desde [git-scm.com](https://git-scm.com/).
2. Instala las dos herramientas en **PowerShell**:
   ```powershell
   npm install -g @anthropic-ai/claude-code
   npm install -g @openai/codex
   ```
3. Inicia sesión una vez, en PowerShell normal (no como Administrador): `claude` (inicia sesión y luego `/exit`) y
   `codex login` (elige *Sign in with ChatGPT*).
4. Descarga **`Ondari.exe`** de la [última versión](https://github.com/alfredo-apa/Ondari/releases) y guárdalo en un
   lugar fijo (por ejemplo una carpeta en Documentos). Haz doble clic. Windows puede avisar que es de un editor
   desconocido: elige **Más información → Ejecutar de todas formas**. **Configuración** muestra ✓ cuando las
   herramientas están listas.

   El .exe no necesita Python. Para usar el código fuente, instala **Python 3.11+** (marca *Add python.exe to PATH*),
   descarga el zip del código y haz doble clic en **`Ondari.bat`**: la primera vez instala lo que necesita.

macOS y Linux: `./run.sh` (menos probado).

### Actualizar

Ondari te avisa cuando sale una versión nueva (puedes desactivarlo en Configuración). Reemplaza `Ondari.exe` por el
nuevo (o descomprime el nuevo código sobre la carpeta anterior) y ábrelo. Tus proyectos viven en
`%LOCALAPPDATA%\Ondari`, fuera del programa, así que siempre siguen ahí.

## Primeros pasos

1. **Proyecto** → ponle nombre → elige dónde crear su carpeta (o vincula una existente, o sin código).
2. **Configuración**: escribe tus **instrucciones generales** y elige **tu rol en el equipo**.
3. **⚙ Configuración del proyecto**: instrucciones del proyecto, roles del equipo y, si tiene código, permisos por IA.
4. Pregúntale a la mesa. Empieza con el modo **Mesa redonda**. Usa **@Claude** o **@ChatGPT** para llamar a una IA.

La guía completa está en la [Guía de uso](docs/user-guide.md) (en inglés).

## Privacidad y seguridad

- Tus proyectos, chats y configuración se quedan en tu computadora (`%LOCALAPPDATA%\Ondari`, se muestra en Configuración).
- Los mensajes solo van a las herramientas de IA que usas y a los invitados que invites.
- Los controles principales solo se abren en tu propia computadora. Los teléfonos se vinculan con un código; los
  invitados usan un puerto aparte y un enlace privado. Nada es accesible desde fuera hasta que lo abras en **Conexiones**.

Detalles y cómo reportar una vulnerabilidad: [SECURITY.md](SECURITY.md). No pongas contraseñas ni datos personales
de otras personas (pacientes, clientes) en mensajes o archivos de conocimiento.

## Documentación

- [Guía de uso](docs/user-guide.md): proyectos, modos, orden de turnos, edición, Git, imágenes, documentos, Compartido conmigo, configuración
- [Teléfono](docs/phone.md) · [Invitados](docs/guests.md) · [Solución de problemas](docs/troubleshooting.md)
- [Arquitectura](docs/architecture.md) · [Traducciones](docs/translations.md) · [Hoja de ruta](ROADMAP.md)
- [Cambios](CHANGELOG.md) · [Cómo contribuir](CONTRIBUTING.md) · [Código de conducta](CODE_OF_CONDUCT.md)

## Créditos y licencia

**Hecho con Claude Opus 5.5 de Anthropic.**

Ondari es **gratis para uso no comercial** bajo la [Licencia PolyForm Noncommercial 1.0.0](LICENSE).
Puedes usarlo, estudiarlo, modificarlo y compartirlo con cualquier fin no comercial: proyectos personales,
estudio, pasatiempos, investigación, y el trabajo de organizaciones benéficas, escuelas, centros públicos de
investigación y gobierno. Si lo compartes, o una obra basada en él, incluye la licencia y las dos líneas
`Required Notice:` de [NOTICE](NOTICE), que llevan el crédito anterior. Venderlo, ofrecerlo como servicio de pago
o usarlo en un negocio con fines de lucro requiere un permiso aparte del titular de los derechos.

El código es público, pero como el uso comercial está restringido, es un proyecto de *código disponible*
(source-available), no "código abierto" en el sentido de la OSI.

Ondari es un proyecto independiente. No está afiliado, respaldado ni patrocinado por Anthropic, OpenAI, Google ni
ningún otro proveedor de IA. "Claude" y "Claude Code" son marcas de Anthropic, PBC. "ChatGPT" y "Codex" son marcas de
OpenAI. "Gemini" y "Antigravity" son marcas de Google LLC. Los demás nombres pertenecen a sus dueños.
Eres responsable de usar cada servicio de IA según sus propios términos.
