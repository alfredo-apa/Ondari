/* Ondari: English / Español.
   The interface is written in English; in Spanish, this file swaps interface text as it appears.
   AI replies, your messages and anything you type are never touched (see SKIP). */
(function () {
  const ES = {
    // general
    "Ondari": "Ondari", "· local": "· local", "Project": "Proyecto", "Projects": "Proyectos", "Import": "Importar",
    "Settings": "Configuración", "Save": "Guardar", "Cancel": "Cancelar", "Close": "Cerrar", "Delete": "Eliminar",
    "Create": "Crear", "Creating…": "Creando…", "Loading…": "Cargando…", "Copy": "Copiar", "Copied": "Copiado",
    "Open": "Abrir", "Remove": "Quitar", "Approve": "Aprobar", "Deny": "Rechazar", "Revoke": "Revocar",
    "Preview": "Vista previa", "Read": "Leer", "Reading…": "Leyendo…", "Send": "Enviar", "Share": "Compartir",
    "Name": "Nombre", "Content": "Contenido", "Enabled": "Activado", "none": "ninguno", "Mine": "Míos",
    "Browse…": "Examinar…", "Clone": "Clonar", "Cloning…": "Clonando…", "Connect": "Conectar", "Pull": "Actualizar",
    "Export .md": "Exportar .md", "Imported": "Importado", "Import as project": "Importar como proyecto",
    "Saved": "Guardado", "Settings saved": "Configuración guardada", "Check again": "Comprobar de nuevo", "Checking…": "Comprobando…",
    "◐ Auto": "◐ Auto", "☀ Light": "☀ Claro", "☾ Dark": "☾ Oscuro",
    "Seats, sign-in check and settings": "Asientos, verificación de sesión y configuración",
    "Import Claude / ChatGPT exports": "Importar exportaciones de Claude / ChatGPT",

    // sidebar & empty states
    "No projects yet. Create one, or import a Claude project.": "Aún no hay proyectos. Crea uno o importa un proyecto de Claude.",
    "New round table": "Nueva mesa redonda",
    "Bring Claude and ChatGPT to one table": "Claude y ChatGPT en la misma mesa",
    "Create a project": "Crear un proyecto", "Import exports": "Importar exportaciones",
    "Start a round table to work on this project.": "Abre una mesa redonda para trabajar en este proyecto.",
    "Ask something. Every seat gets the project context below, plus the whole conversation.": "Pregunta algo. Cada asiento recibe el contexto del proyecto y toda la conversación.",

    // composer
    "Ask the table… (Ctrl+Enter to send)": "Pregunta a la mesa… (Ctrl+Enter para enviar)",
    "Let them edit files": "Permitir editar archivos",
    "Claude Code and Codex may change files in the linked repo (never commits). Off = read-only.": "Claude Code y Codex pueden modificar archivos del repositorio vinculado (nunca hacen commit). Apagado = solo lectura.",
    "Edits are off while answering a guest's message": "La edición está apagada al responder el mensaje de un invitado",
    "Round table": "Mesa redonda", "Independent": "Independiente", "Debate": "Debate", "First seat only": "Solo el primer asiento",
    "Round table: each builds on the last · Independent: answer without seeing each other · Debate: several rounds of responding to each other": "Mesa redonda: cada uno parte del anterior · Independiente: responden sin verse · Debate: varias rondas respondiéndose",
    "Debate rounds": "Rondas de debate", "Who writes a final merged answer": "Quién escribe la respuesta final combinada",
    "No final answer": "Sin respuesta final",
    "Let the table answer": "Que responda la mesa", "Let the AIs reply to the guest's message": "Que las IA respondan al mensaje del invitado",
    "Turn on at least one seat": "Activa al menos un asiento",
    "Edits are off in Independent mode, so two seats don't change the same files at once": "En modo Independiente no se edita, para que dos asientos no cambien los mismos archivos a la vez",
    "Delete this round table?": "¿Eliminar esta mesa redonda?",
    "You": "Tú", "guest": "invitado", "Save to project": "Guardar en el proyecto",
    "Saved to project knowledge": "Guardado en el conocimiento del proyecto",
    "Save this message into the project's knowledge as:": "Guardar este mensaje en el conocimiento del proyecto como:",
    "final answer": "respuesta final", "independent": "independiente",
    "Team up": "En equipo", "plan": "plan", "part": "parte", "combined": "combinado",
    "Round table: each builds on the last · Team up: split the work, each does a part, one combines · Independent: answer without seeing each other · Debate: several rounds of responding to each other": "Mesa redonda: cada uno parte del anterior · En equipo: se reparten el trabajo, cada uno hace su parte y uno lo une · Independiente: responden sin verse · Debate: varias rondas respondiéndose",
    "Team roles": "Roles del equipo", "(optional: what each AI focuses on)": "(opcional: en qué se enfoca cada IA)",
    "e.g. Builder: designs and writes the main code": "p. ej. Constructor: diseña y escribe el código principal",
    "e.g. Reviewer: checks, tests, finds problems": "p. ej. Revisor: revisa, prueba y encuentra problemas",
    "e.g. Researcher": "p. ej. Investigador",

    // project panel
    "Description: what this project is": "Descripción: qué es este proyecto",
    "Instructions for every seat": "Instrucciones para cada asiento", "Project instructions (added to your general instructions in Settings)": "Instrucciones del proyecto (se suman a tus instrucciones generales en Configuración)",
    "e.g. WPF/.NET 10, MVVM, SQL Server Express. Answer in Spanish. Prefer complete files.": "p. ej. WPF/.NET 10, MVVM, SQL Server Express. Responde en español. Prefiere archivos completos.",
    "Delete project": "Eliminar proyecto",
    "Summary for guests": "Resumen para invitados", "(every guest can read this)": "(todos los invitados pueden leerlo)",
    "What the project is, its stage, what input you'd like. Keep anything private out.": "Qué es el proyecto, en qué etapa está, qué aportes buscas. No incluyas nada privado.",
    "Draft it": "Redactarlo", "Drafting…": "Redactando…", "An AI drafts it; you review before saving": "Una IA lo redacta; tú lo revisas antes de guardar",
    "Review before saving.": "Revísalo antes de guardar.", "Draft ready. Review it, then Save": "Borrador listo. Revísalo y luego guarda",
    "Knowledge": "Conocimiento",
    "Notes, specs, imported chats. All enabled files go to every seat.": "Notas, especificaciones, chats importados. Todos los archivos activos van a cada asiento.",
    "+ Note": "+ Nota", "+ Upload files": "+ Subir archivos", "Include in context": "Incluir en el contexto",
    "Brief": "Resumen", "Have a seat condense this into a short brief": "Que un asiento lo resuma en un informe breve",
    "New note": "Nota nueva", "Add": "Agregar",
    "Code: repos and folders": "Código: repositorios y carpetas",
    "File patterns (empty = common code and doc files)": "Patrones de archivo (vacío = archivos de código y documentos comunes)",
    "Connect a GitHub repo (URL or owner/repo)": "Conectar un repositorio de GitHub (URL o dueño/repo)",
    "List my GitHub repos": "Ver mis repositorios de GitHub",
    "…or link a folder already on this laptop": "…o vincula una carpeta que ya esté en esta laptop",
    "The seats read the source files plus the branch, recent commits and uncommitted changes. bin, obj, node_modules, Library and Temp are skipped. Clones live in the app's data/repos folder.": "Los asientos leen el código, la rama, los commits recientes y los cambios sin confirmar. Se omiten bin, obj, node_modules, Library y Temp. Los clones quedan en la carpeta data/repos de la app.",
    "Unlink (files stay on disk)": "Desvincular (los archivos quedan en el disco)",
    "Enter a repo URL or owner/repo": "Escribe la URL del repositorio o dueño/repo",
    "Your GitHub repositories": "Tus repositorios de GitHub", "Filter…": "Filtrar…",
    "Context preview": "Vista previa del contexto",
    "First 20,000 characters of what each seat receives.": "Primeros 20 000 caracteres de lo que recibe cada asiento.",
    "truncated, raise the limit in Settings or turn files off": "recortado: sube el límite en Configuración o desactiva archivos",

    // new project
    "New project": "Proyecto nuevo",
    "Description: what you're building (every seat reads it)": "Descripción: qué estás construyendo (cada asiento la lee)",
    "Create a code folder for it (with Git) and link it": "Crear una carpeta de código (con Git) y vincularla",
    "Parent folder: the project gets its own folder inside it": "Carpeta principal: el proyecto tendrá su propia carpeta dentro",
    "Also create a private GitHub repo": "Crear también un repositorio privado en GitHub",
    "Uses your GitHub token from Settings.": "Usa tu token de GitHub de la Configuración.",
    "Needs a GitHub token: Settings → Optional.": "Requiere un token de GitHub: Configuración → Opcional.",
    "Existing code? Leave the box unticked and link its folder or clone it from GitHub in the project panel.": "¿Código existente? Deja la casilla sin marcar y vincula su carpeta o clónalo desde GitHub en el panel del proyecto.",
    "Give the project a name": "Ponle un nombre al proyecto", "Create a project first": "Primero crea un proyecto",

    // settings
    "One-time setup.": "Configuración inicial.",
    "Seats": "Asientos", "+ Add seat": "+ Agregar asiento", "New seat": "Asiento nuevo", "List available models": "Ver modelos disponibles",
    "Optional: API keys, GitHub token, limits": "Opcional: claves de API, token de GitHub, límites",
    "Anthropic API key (Claude)": "Clave de API de Anthropic (Claude)", "OpenAI API key (ChatGPT)": "Clave de API de OpenAI (ChatGPT)",
    "GitHub token (optional: for listing and cloning private repos; otherwise your normal git sign-in is used)": "Token de GitHub (opcional: para listar y clonar repositorios privados; si no, se usa tu sesión normal de git)",
    "Your name (guests see it on your messages)": "Tu nombre (los invitados lo ven en tus mensajes)",
    "Where new project folders go": "Dónde se crean las carpetas de proyectos nuevos",
    "Max output tokens per reply": "Máximo de tokens por respuesta", "Context limit (characters per seat)": "Límite de contexto (caracteres por asiento)",
    "Claude Code (your Claude plan)": "Claude Code (tu plan de Claude)", "Codex (your ChatGPT plan)": "Codex (tu plan de ChatGPT)",
    "Anthropic API (paid)": "API de Anthropic (de pago)", "OpenAI API (paid)": "API de OpenAI (de pago)", "Ollama (local)": "Ollama (local)",
    "Sign in once with your existing accounts:": "Inicia sesión una vez con tus cuentas actuales:",
    "Restart Ondari and come back here to check.": "Reinicia Ondari y vuelve aquí para comprobar.",
    "from nodejs.org (needed once for both tools).": "desde nodejs.org (se necesita una vez para ambas herramientas).",
    "and run:": "y ejecuta:", "Sign in with ChatGPT": "Sign in with ChatGPT",

    "Ondari uses your": "Ondari usa tus planes",
    "plans through their official command-line tools, Claude Code and Codex. No API keys and no extra charges: each reply counts toward your normal plan limits.": "a través de sus herramientas oficiales de línea de comandos, Claude Code y Codex. Sin claves de API ni cargos extra: cada respuesta cuenta dentro de los límites normales de tu plan.",
    "and": "y", "or": "o", ": choose your Claude account, then type": ": elige tu cuenta de Claude y luego escribe", ": choose": ": elige",
    "If a seat says it isn't signed in: run": "Si un asiento dice que no ha iniciado sesión: ejecuta",
    "once in PowerShell. Don't set ANTHROPIC_API_KEY / OPENAI_API_KEY in Windows; Ondari hides them from the tools anyway, so they always use your plans.": "una vez en PowerShell. No configures ANTHROPIC_API_KEY / OPENAI_API_KEY en Windows; de todos modos Ondari se las oculta a las herramientas, así que siempre usan tus planes.",
    "API keys are only used by seats set to the": "Las claves de API solo las usan los asientos configurados con el proveedor",
    "provider. Those are billed per use, separately from your subscriptions. Leave them empty to stay on your plans.": ". Esos se cobran por uso, aparte de tus suscripciones. Déjalas vacías para quedarte en tus planes.",
    "Base URL": "URL base", "default model of your plan": "modelo predeterminado de tu plan", "model id": "id del modelo",
    "default model": "modelo predeterminado", "Theme": "Tema", "Enabled": "Activado",
    "Install": "Instala", "Open": "Abre",
    "(leave empty for OpenAI; or any OpenAI-compatible server such as LM Studio)": "(déjalo vacío para OpenAI; o cualquier servidor compatible con OpenAI, como LM Studio)",

    "Uses your subscription": "Usa tu suscripción", "Free · runs on your computer": "Gratis · funciona en tu computadora",
    "API key · pay per use or free tier": "Clave de API · pago por uso o nivel gratuito",
    "Add an AI to the table": "Agregar una IA a la mesa", "+ Add an AI (Gemini, local models, APIs…)": "+ Agregar una IA (Gemini, modelos locales, API…)",
    "API seats are billed by each company (some have free tiers). Their keys are stored only on this computer.": "Los asientos de API los cobra cada empresa (algunas tienen nivel gratuito). Las claves solo se guardan en esta computadora.",
    "Added. Fill in what it needs below, then Save.": "Agregado. Completa abajo lo que necesite y luego Guarda.",
    "Get a key ↗": "Obtener una clave ↗", "Download ↗": "Descargar ↗", "saved": "guardada",
    "leave empty to keep the saved key": "déjalo vacío para conservar la clave guardada", "paste the key": "pega la clave",
    "Advanced: base URL": "Avanzado: URL base", "model id (↻ lists them)": "id del modelo (↻ los lista)",
    "Antigravity CLI (your Google account)": "Antigravity CLI (tu cuenta de Google)", "OpenAI-compatible API": "API compatible con OpenAI",
    "Anthropic API": "API de Anthropic",
    "Your Claude plan (Pro/Max)": "Tu plan de Claude (Pro/Max)", "Your ChatGPT plan (Plus/Pro)": "Tu plan de ChatGPT (Plus/Pro)",
    "Your Google account: free tier or Google AI Pro/Ultra · experimental": "Tu cuenta de Google: nivel gratuito o Google AI Pro/Ultra · experimental",
    "Free models on your computer": "Modelos gratuitos en tu computadora", "Google AI Studio key · has a free tier": "Clave de Google AI Studio · tiene nivel gratuito",
    "Hundreds of models with one key": "Cientos de modelos con una sola clave", "Mistral AI models": "Modelos de Mistral AI",
    "Very fast open models · has a free tier": "Modelos abiertos muy rápidos · tiene nivel gratuito", "DeepSeek models": "Modelos de DeepSeek",
    "xAI models": "Modelos de xAI", "Claude by API key": "Claude con clave de API", "GPT models by API key": "Modelos GPT con clave de API",
    "Any service with an OpenAI-style API": "Cualquier servicio con una API estilo OpenAI", "Other OpenAI-compatible": "Otro compatible con OpenAI",
    "Install it from": "Instálalo desde", ", then run": ", luego ejecuta",
    "once in PowerShell and sign in with your Google account. Free accounts have lower daily limits than Google AI Pro/Ultra.": "una vez en PowerShell e inicia sesión con tu cuenta de Google. Las cuentas gratuitas tienen límites diarios menores que Google AI Pro/Ultra.",

    "Autosave": "Autoguardado", "Keep a copy of this project in its folder": "Guardar una copia de este proyecto en su carpeta",
    "Off.": "Apagado.", "Saved": "Guardado", "Saving to": "Guardando en",
    "Choose a folder below (or link a code folder) to turn it on.": "Elige una carpeta abajo (o vincula una carpeta de código) para activarlo.",
    "Default: the linked code folder": "Predeterminado: la carpeta de código vinculada",
    "Round tables, knowledge, instructions and roles, in a hidden .ondari folder (left out of Git). Restore it with Import → Existing folder.": "Mesas redondas, conocimiento, instrucciones y roles, en una carpeta oculta .ondari (fuera de Git). Restáuralo con Importar → Carpeta existente.",
    "Code": "Código", "Create a new code folder (with Git) and link it": "Crear una carpeta de código nueva (con Git) y vincularla",
    "Use a folder that already exists on this computer": "Usar una carpeta que ya existe en esta computadora",
    "No code (writing, planning, questions)": "Sin código (escritura, planificación, preguntas)",
    "Left empty with an existing folder: taken from its README": "Si lo dejas vacío con una carpeta existente: se toma de su README",
    "The folder with your code": "La carpeta con tu código", "Choose the folder with your code.": "Elige la carpeta con tu código.",
    "Choose the folder with your code": "Elige la carpeta con tu código",
    "Claude / ChatGPT export": "Exportación de Claude / ChatGPT", "Ondari or Round Table projects": "Proyectos de Ondari o Round Table", "Existing folder": "Carpeta existente",
    "Request a data export in each app's settings. You'll get a .zip by email. Choose the .zip, or the folder you unzipped it into, or its conversations.json. The file is read here on your PC.": "Solicita una exportación de datos en la configuración de cada app. Recibirás un .zip por correo. Elige el .zip, la carpeta donde lo descomprimiste o su conversations.json. El archivo se lee aquí en tu PC.",
    "File…": "Archivo…", "Folder…": "Carpeta…",
    "Bring in projects from another Ondari: an older copy of the app, a backup, or another computer. Choose its": "Trae proyectos de otro Ondari: una copia anterior de la app, un respaldo u otra computadora. Elige su carpeta",
    "folder, its": ", su carpeta", "folder, or a single project folder. Nothing is changed or deleted there.": "o la carpeta de un solo proyecto. Allí no se cambia ni se borra nada.",
    "Don't know where it is?": "¿No sabes dónde está?", "Search this computer": "Buscar en esta computadora",
    "Turn a folder that's already on this computer (a repo, a website, a game) into a project. The folder is linked, not copied; its README becomes the description.": "Convierte en proyecto una carpeta que ya está en esta computadora (un repositorio, un sitio web, un juego). La carpeta se vincula, no se copia; su README pasa a ser la descripción.",
    "Create project": "Crear proyecto", "Choose a folder first": "Primero elige una carpeta",
    "Searching your Downloads, Desktop, Documents and other usual folders…": "Buscando en Descargas, Escritorio, Documentos y otras carpetas habituales…",
    "No earlier Ondari data found in the usual folders. If you know where the old copy is, choose its data folder above.": "No se encontraron datos anteriores de Ondari en las carpetas habituales. Si sabes dónde está la copia anterior, elige su carpeta data arriba.",
    "Found projects from an earlier Ondari": "Se encontraron proyectos de un Ondari anterior",
    "Import them to keep working where you left off. The old copy isn't changed.": "Impórtalos para seguir donde lo dejaste. La copia anterior no se modifica.",
    "copied before": "copiado antes", "project": "proyecto", "projects": "proyectos", "Nothing new to import": "No hay nada nuevo que importar",
    "Your projects and settings are stored in": "Tus proyectos y configuración se guardan en",
    "Back this folder up. Updating Ondari never touches it.": "Respalda esta carpeta. Actualizar Ondari nunca la toca.",
    "Restored the project from its autosave copy in that folder.": "Se restauró el proyecto desde su copia de autoguardado en esa carpeta.",
    "That project is already here.": "Ese proyecto ya está aquí.",

    "Overview": "Resumen general", "Features": "Funciones", "Decisions": "Decisiones", "done": "listas", "in progress": "en curso", "planned": "planeadas",
    "Planned": "Planeada", "In progress": "En curso", "Done": "Lista", "new": "nueva", "kept": "se mantiene",
    "No summary yet. Write one, or press Refresh with AI.": "Aún no hay resumen. Escribe uno o presiona Actualizar con IA.",
    "Edit summary": "Editar resumen", "Refresh with AI": "Actualizar con IA", "Reading the project…": "Leyendo el proyecto…",
    "A seat reads the project and recent round tables and proposes an update; you review it first": "Un asiento lee el proyecto y las mesas redondas recientes y propone una actualización; tú la revisas primero",
    "No features yet.": "Aún no hay funciones.", "New feature": "Nueva función",
    "Remove: the AIs may ask again": "Quitar: las IA podrán volver a preguntar",
    "Decisions you make when the AIs ask you appear here, and every round follows them.": "Las decisiones que tomas cuando las IA te preguntan aparecen aquí, y cada ronda las sigue.",
    "The AIs see this overview and your decisions in every round.": "Las IA ven este resumen y tus decisiones en cada ronda.",
    "Proposed overview": "Resumen propuesto", "Drafted by": "Redactado por",
    "Review it, then accept or cancel. Decisions aren't changed.": "Revísalo y luego acepta o cancela. Las decisiones no se modifican.",
    "Accept": "Aceptar", "Overview updated": "Resumen actualizado",
    "The AIs ask me when a decision is mine (the table pauses)": "Las IA me preguntan cuando una decisión es mía (la mesa se pausa)",
    "needs your decision": "necesita tu decisión", "Answered": "Respondido", "Or write your own answer": "O escribe tu propia respuesta",
    "Your answers are saved as decisions every later round follows.": "Tus respuestas se guardan como decisiones que siguen todas las rondas posteriores.",
    "Send answers": "Enviar respuestas", "My answers to": "Mis respuestas para", "(no preference, you decide)": "(sin preferencia, decidan ustedes)", "Answer at least one question": "Responde al menos una pregunta",
    "has questions for you. The table continues when you answer.": "tiene preguntas para ti. La mesa continúa cuando respondas.",

    "Window": "Ventana", "desktop window": "ventana de escritorio", "app window (Microsoft Edge)": "ventana de app (Microsoft Edge)",
    "browser tab": "pestaña del navegador", "no window": "sin ventana", "starting": "iniciando",
    "Quit": "Salir", "Stop Ondari completely": "Detener Ondari por completo",
    "Quit Ondari? Guests are disconnected and any round in progress stops.": "¿Salir de Ondari? Los invitados se desconectan y se detiene cualquier ronda en curso.",
    "Ondari has stopped.": "Ondari se detuvo.", "You can close this window.": "Puedes cerrar esta ventana.",
    "Ondari is running in a browser tab because the desktop window couldn't start.": "Ondari se está ejecutando en una pestaña del navegador porque la ventana de escritorio no pudo iniciarse.",
    "Run Ondari.bat again to repair it. Use Quit (in Settings) when you're done, so it doesn't keep running in the background.": "Ejecuta Ondari.bat de nuevo para repararlo. Usa Salir (en Configuración) al terminar, para que no siga ejecutándose en segundo plano.",

    "Plan": "Plan", "Parts": "Partes", "Combine": "Unir",
    "is planning the work…": "está planificando el trabajo…", "is working on their part…": "está trabajando en su parte…",
    "are working on their parts…": "están trabajando en sus partes…", "is combining the parts…": "está uniendo las partes…",

    "Commit": "Commit", "Review and commit the changes": "Revisar y hacer commit de los cambios", "Commit changes": "Hacer commit de los cambios",
    "Nothing to commit: the working tree is clean.": "No hay nada para commit: no hay cambios pendientes.",
    "changed files": "archivos modificados", "diff": "cambios", "Hide": "Ocultar", "Commit message": "Mensaje del commit",
    "What changed and why": "Qué cambió y por qué", "Suggest message": "Sugerir mensaje",
    "Let the AIs prepare commits": "Que las IA preparen los commits", "Push after committing": "Hacer push después del commit",
    "Ondari runs the commit. The AIs only suggest messages; nothing is committed or pushed until you click.": "Ondari hace el commit. Las IA solo sugieren mensajes; no se hace commit ni push hasta que tú hagas clic.",
    "Select at least one file": "Selecciona al menos un archivo", "is reading the changes…": "está leyendo los cambios…",
    "Message suggested by": "Mensaje sugerido por", "Proposed commits": "Commits propuestos", "by": "por",
    "Commit these": "Hacer estos commits", "Write a commit message first": "Primero escribe un mensaje de commit",
    "Nothing selected": "No hay nada seleccionado", "Committed, but the push failed: ": "Commit hecho, pero el push falló: ",
    "Committed and pushed": "Commit y push hechos", "commit created": "commit creado", "commits created": "commits creados",
    "uncommitted change in": "cambio sin commit en", "uncommitted changes in": "cambios sin commit en", "Review & commit": "Revisar y hacer commit",
    "modified": "modificado", "added": "agregado", "deleted": "eliminado", "renamed": "renombrado", "copied": "copiado", "new": "nuevo", "conflict": "conflicto",

    "Project settings": "Configuración del proyecto", "General": "General", "Permissions": "Permisos", "Pull": "Actualizar", "no Git": "sin Git",
    "Read only": "Solo lectura", "Edit files": "Editar archivos", "Edit + run build & tests": "Editar + compilar y probar", "Edit + run": "Editar + ejecutar",
    "Reads and searches the project; changes nothing.": "Lee y busca en el proyecto; no cambia nada.",
    "Changes files in the project's folders. Runs no commands.": "Cambia archivos en las carpetas del proyecto. No ejecuta comandos.",
    "Changes files and may run only the commands listed below.": "Cambia archivos y solo puede ejecutar los comandos de abajo.",
    "What each AI may do when": "Lo que cada IA puede hacer cuando", "is ticked for a round. With it unticked, every AI is read-only. Guests' messages are always read-only.": "está marcado en una ronda. Sin marcar, todas las IA son de solo lectura. Los mensajes de invitados siempre son de solo lectura.",
    "Commands the AIs may run at the \"Edit + run build & tests\" level": "Comandos que las IA pueden ejecutar en el nivel \"Editar + compilar y probar\"",
    "Comma-separated. Each command also allows its arguments (e.g. dotnet test --filter …).": "Separados por comas. Cada comando también permite sus argumentos (p. ej. dotnet test --filter …).",
    "How each tool applies it": "Cómo lo aplica cada herramienta", "only the listed commands": "solo los comandos listados", "commands run inside its sandbox": "los comandos se ejecutan en su entorno aislado",
    "All levels: only the project's linked folders, never committing (you commit from the Commit dialog), API keys hidden. Your own Claude Code / Codex settings files can add permissions on top.": "En todos los niveles: solo las carpetas vinculadas del proyecto, sin commits (tú los haces desde el diálogo de Commit) y claves de API ocultas. Tus propios archivos de configuración de Claude Code / Codex pueden agregar permisos.",
    "General instructions": "Instrucciones generales",
    "e.g. Answer in Spanish. Keep explanations brief. I'm learning React: explain new concepts.": "p. ej. Responde en español. Explicaciones breves. Estoy aprendiendo React: explica los conceptos nuevos.",
    "For every project and every AI. Each project's instructions and team roles add to these and win when they're more specific.": "Para todos los proyectos y todas las IA. Las instrucciones y roles de cada proyecto se suman a estas y tienen prioridad cuando son más específicos.",

    "no linked code folder": "sin carpeta de código vinculada", "edits are switched off for this round": "la edición está desactivada en esta ronda", "answering a guest": "respondiendo a un invitado",
    "Edits are switched off for this project's rounds, so every AI is read-only right now.": "La edición está desactivada en las rondas de este proyecto, así que ahora todas las IA son de solo lectura.",
    "Turn edits on": "Activar edición",

    "Ask the table… Type @ to call one AI. Paste or drop images and documents. (Ctrl+Enter to send)": "Pregunta a la mesa… Escribe @ para llamar a una IA. Pega o arrastra imágenes y documentos. (Ctrl+Enter para enviar)",
    "📎 Image": "📎 Imagen", "🎨 Create image": "🎨 Crear imagen", "Attach images (or paste / drop them)": "Adjuntar imágenes (o pégalas / arrástralas)",
    "Ask an AI to create an image from your text": "Pide a una IA que cree una imagen a partir de tu texto",
    "Add this image to the project folder?": "¿Agregar esta imagen a la carpeta del proyecto?", "Folder inside the project": "Carpeta dentro del proyecto", "File name": "Nombre del archivo",
    "Add to project": "Agregar al proyecto", "Only in this conversation": "Solo en esta conversación",
    "This project has no code folder linked, so the image stays in the conversation.": "Este proyecto no tiene carpeta de código vinculada, así que la imagen se queda en la conversación.",
    "Added to the project:": "Agregada al proyecto:", "Download": "Descargar", "images up to 20 MB": "imágenes de hasta 20 MB",
    "all": "todos", "everyone answers": "responden todos", "Describe the image you want first.": "Primero describe la imagen que quieres.",
    "Only": "Solo", "will answer": "responderá", "is making the image…": "está creando la imagen…", "image": "imagen",
    "Aliases for @": "Alias para @", "e.g. claudio, cl": "p. ej. claudio, cl", "Call it with": "Llámala con", "or": "o",
    "creating an image in Ondari's image folder": "creando una imagen en la carpeta de imágenes de Ondari",

    "Quick answer": "Respuesta rápida", "quick answer": "respuesta rápida", "Ask the whole table": "Preguntar a toda la mesa",
    "Simple question: quick answer from": "Pregunta simple: respuesta rápida de",
    "Simple questions (status, what's pending…) get a quick, short answer from one AI": "Las preguntas simples (estado, qué falta…) reciben una respuesta rápida y corta de una sola IA",

    "This round table is still working. You can use another one meanwhile.": "Esta mesa sigue trabajando. Mientras tanto puedes usar otra.",
    "the table finished": "la mesa terminó", "working…": "trabajando…",
    "waiting: another round table is editing this folder": "esperando: otra mesa está editando esta carpeta",
    "This answer was lost (Ondari restarted). Send the message again.": "Se perdió esta respuesta (Ondari se reinició). Envía el mensaje de nuevo.",

    "Project manager": "Gerente de proyecto", "Product owner": "Dueño del producto", "Developer": "Desarrollador", "Designer": "Diseñador",
    "Tester": "Tester / QA", "Domain expert": "Experto del dominio", "Learner": "Aprendiz",
    "Your role on the team": "Tu rol en el equipo", "Or write your own, e.g. Lab director and tester": "O escribe el tuyo, p. ej. Director de laboratorio y tester",
    "The AIs work with you as a teammate in that role: they hand you tasks (shown in the Overview), ask you what's yours to decide, and give you a part in Team up when it fits. Each project can change it in Team roles.": "Las IA trabajan contigo como compañero en ese rol: te asignan tareas (se ven en el Resumen general), te preguntan lo que te toca decidir y te dan una parte en Trabajo en equipo cuando aplica. Cada proyecto puede cambiarlo en Roles del equipo.",
    "Your tasks": "Tus tareas", "open": "pendiente(s)", "When the AIs hand you something to do, it appears here.": "Cuando las IA te asignen algo, aparecerá aquí.",
    "Set your role in Settings so the AIs can work with you as a teammate.": "Define tu rol en Configuración para que las IA trabajen contigo como compañero.",
    "Add a task for yourself": "Agregar una tarea para ti", "You": "Tú", "From Settings:": "De Configuración:", "e.g. Project manager": "p. ej. Gerente de proyecto",
    "This phone": "Este teléfono", "If this phone ever loses its pairing, a recovery key gets you back in without the laptop.": "Si este teléfono pierde la vinculación, una clave de recuperación te deja entrar de nuevo sin la laptop.",
    "Make a new recovery key": "Crear una clave de recuperación nueva", "Make a new recovery key for this phone? The old one stops working.": "¿Crear una clave de recuperación nueva para este teléfono? La anterior deja de funcionar.",
    "Recovery key": "Clave de recuperación", "Save it somewhere safe (a note, your password manager). If this phone loses its pairing, type it on the pairing page.": "Guárdala en un lugar seguro (una nota, tu gestor de contraseñas). Si este teléfono pierde la vinculación, escríbela en la página de vinculación.",
    "Copy": "Copiar", "Copied": "Copiada", "I saved it": "Ya la guardé",
    "no recovery key yet: on the phone, Settings → Make a new recovery key": "aún sin clave de recuperación: en el teléfono, Configuración → Crear una clave de recuperación nueva",
    "Can't reach your computer": "No se puede llegar a tu computadora", "Ondari isn't running on the laptop": "Ondari no está abierto en la laptop",
    "Open Ondari on the laptop.": "Abre Ondari en la laptop.", "Check that Tailscale is on, and the laptop is awake.": "Revisa que Tailscale esté activo y que la laptop esté despierta.",
    "Trying again…": "Reintentando…",
    "is available": "está disponible", "you have": "tienes", "See what's new and download": "Ver novedades y descargar", "Later": "Después",
    "Your projects are kept when you update: replace Ondari.exe (or the program folder) and open it again.": "Tus proyectos se conservan al actualizar: reemplaza Ondari.exe (o la carpeta del programa) y ábrelo de nuevo.",
    "Couldn't check for updates": "No se pudo buscar actualizaciones", "You have the latest version": "Tienes la versión más reciente",
    "Tell me when a new version of Ondari is out (checks GitHub twice a day; nothing about you is sent)": "Avisarme cuando salga una versión nueva de Ondari (revisa GitHub dos veces al día; no se envía nada sobre ti)",
    "Check now": "Revisar ahora",
    "Tailscale Funnel (guests, nothing to install)": "Tailscale Funnel (invitados, sin instalar nada)",
    "Uses the Tailscale you already have. Your guests open the link in any browser, no install. The first time, Tailscale may ask you to allow Funnel for this computer (the message below says where).": "Usa el Tailscale que ya tienes. Tus invitados abren el enlace en cualquier navegador, sin instalar nada. La primera vez, Tailscale puede pedirte que permitas Funnel para esta computadora (el mensaje de abajo dice dónde).",
    "Pair once on the https address. If a phone loses its pairing, it can get back in with its recovery key.": "Vincula una vez en la dirección https. Si un teléfono pierde la vinculación, puede volver a entrar con su clave de recuperación.",
    "Preview": "Vista previa", "Download": "Descargar",
    "Share": "Compartir", "Share project": "Compartir proyecto", "Invite someone to the whole project": "Invita a alguien a todo el proyecto",
    "Guests open a link in their browser, or in their own Ondari (Shared with me). They start read-only, and you approve if they ask to participate or to see the project files. The AIs only answer a guest when you press Let the table answer, and guests can never trigger file edits.": "Los invitados abren un enlace en su navegador, o en su propio Ondari (Compartido conmigo). Empiezan en solo lectura, y tú apruebas si piden participar o ver los archivos del proyecto. Las IAs solo responden a un invitado cuando presionas Que la mesa responda, y los invitados nunca pueden provocar cambios en archivos.",
    "Guest access is off. Turning it on opens a guest-only port that only shows what you share, on the networks you choose in Connections.": "El acceso de invitados está apagado. Al activarlo se abre un puerto solo para invitados que muestra únicamente lo que compartes, en las redes que elijas en Conexiones.",
    "Turn on guest access": "Activar acceso de invitados", "Turn off guest access": "Apagar acceso de invitados",
    "For someone in another city, the easiest is Connections → Guests → Tailscale Funnel: they just open the link. Windows may ask to allow Ondari through the firewall: allow it.": "Para alguien en otra ciudad, lo más fácil es Conexiones → Invitados → Tailscale Funnel: solo abre el enlace. Windows puede pedir permitir Ondari en el firewall: permítelo.",
    "Invite someone": "Invitar a alguien", "Their name": "Su nombre", "What they see:": "Qué ve:", "This round table": "Esta mesa redonda",
    "The whole project": "Todo el proyecto", "every table, also new ones": "todas las mesas, también las nuevas", "For how long:": "Por cuánto tiempo:",
    "1 hour": "1 hora", "1 day": "1 día", "1 week": "1 semana", "Permanent": "Permanente",
    "Temporary links stop working by themselves. Permanent ones last until you revoke them.": "Los enlaces temporales dejan de funcionar solos. Los permanentes duran hasta que los revoques.",
    "Let them keep a copy in their Ondari app (readable when your computer is off)": "Dejar que guarde una copia en su app de Ondari (se puede leer con tu computadora apagada)",
    "Create link": "Crear enlace", "whole project": "todo el proyecto", "this table": "esta mesa", "revoked": "revocado", "expired": "vencido",
    "can participate": "puede participar", "read-only": "solo lectura", "permanent": "permanente", "until": "hasta", "seen": "visto",
    "not opened yet": "aún no lo abre", "Copy link": "Copiar enlace", "Can participate": "Puede participar", "Can see project files": "Puede ver los archivos del proyecto",
    "Can keep a copy": "Puede guardar una copia", "Their Ondari keeps a copy they can read when your computer is off. Turning this off deletes their copy the next time they connect.": "Su Ondari guarda una copia que puede leer con tu computadora apagada. Al desactivarlo, su copia se borra la próxima vez que se conecte.",
    "Give access again:": "Dar acceso otra vez:", "Change how long:": "Cambiar duración:", "Revoke": "Revocar", "Remove": "Quitar", "No guests yet.": "Aún no hay invitados.",
    "Write their name first": "Escribe primero su nombre", "Link copied. Send it privately: anyone with it can view.": "Enlace copiado. Envíalo en privado: cualquiera que lo tenga puede verlo.",
    "Shared with me": "Compartido conmigo", "Add an invite link": "Agregar un enlace de invitación",
    "Someone shared a project or a round table with you? Paste the link they sent. You'll follow it here, in your own Ondari, and write to it if they let you.": "¿Alguien compartió contigo un proyecto o una mesa redonda? Pega el enlace que te envió. Lo seguirás aquí, en tu propio Ondari, y podrás escribir si te lo permite.",
    "Cancel": "Cancelar", "Add": "Agregar", "Connecting…": "Conectando…",
    "This invite isn't valid anymore (revoked or expired). Its saved copy was deleted.": "Esta invitación ya no es válida (revocada o vencida). Su copia guardada se borró.",
    "Remove from my list": "Quitar de mi lista", "No connection": "Sin conexión", "to": "con", "their computer": "su computadora",
    "Showing the copy saved": "Mostrando la copia guardada el", "They haven't allowed keeping a copy, so there's nothing to show until it's back.": "No permitió guardar una copia, así que no hay nada que mostrar hasta que vuelva la conexión.",
    "Connected": "Conectado", "you can participate": "puedes participar", "a copy is kept here": "se guarda una copia aquí", "shared by": "compartido por",
    "host": "anfitrión", "guest": "invitado", "Nothing here yet. New messages appear automatically.": "Aún no hay nada. Los mensajes nuevos aparecen solos.",
    "Write to the table… (Ctrl+Enter to send)": "Escribe a la mesa… (Ctrl+Enter para enviar)", "The host": "El anfitrión", "decides when the AIs answer.": "decide cuándo responden las IAs.",
    "You're viewing this. New messages appear automatically.": "Estás viendo esto. Los mensajes nuevos aparecen solos.", "Waiting for approval…": "Esperando aprobación…",
    "Ask to participate": "Pedir participar", "Project files are private.": "Los archivos del proyecto son privados.", "Ask to see project files": "Pedir ver los archivos del proyecto",
    "Project files:": "Archivos del proyecto:", "Asked. You'll see it here when they approve.": "Pedido. Lo verás aquí cuando lo apruebe.", "saved copy": "copia guardada",
    "Remove this from Shared with me? Its saved copy on this computer is deleted too. You can add the link again later.": "¿Quitar esto de Compartido conmigo? Su copia guardada en esta computadora también se borra. Puedes volver a agregar el enlace después.",
    "Have Ondari? Open it and add this link under": "¿Tienes Ondari? Ábrelo y agrega este enlace en", "to follow along from your app.": "para seguirlo desde tu app.",
    "Check my tasks": "Revisar mis tareas", "Reading the round tables…": "Leyendo las mesas…",
    "An AI reads every round table in this project and ticks off what you've already done": "Una IA lee todas las mesas de este proyecto y marca lo que ya hiciste",
    "task closed": "tarea cerrada", "tasks closed": "tareas cerradas", "nothing to close yet": "nada que cerrar todavía",
    "Untick to reopen": "Desmarca para reabrir", "closed by": "cerrada por", "dropped by": "descartada por", "dropped": "descartada",
    "Closed in Your tasks": "Cerradas en Tus tareas",
    "Tasks for you": "Tareas para ti", "(added to Your tasks in the Overview)": "(agregadas a Tus tareas en el Resumen general)",

    "Attach images or documents: PDF, Word, Excel, PowerPoint… (or paste / drop them)": "Adjuntar imágenes o documentos: PDF, Word, Excel, PowerPoint… (o pégalos / arrástralos)",
    "documents up to 50 MB": "documentos de hasta 50 MB", "Reading": "Leyendo", "no text found": "no se encontró texto", "characters": "caracteres", "no text": "sin texto",
    "In the project knowledge as": "En el conocimiento del proyecto como", "The AIs read its text in this round table. Keep it for the whole project?": "Las IA leen su texto en esta mesa. ¿Lo guardas para todo el proyecto?",
    "Add to knowledge": "Agregar al conocimiento", "Its text goes into the project knowledge, so every round table sees it": "Su texto pasa al conocimiento del proyecto, así lo ven todas las mesas",
    "Copy to project folder": "Copiar a la carpeta del proyecto", "not a text document; attach images in the message box": "no es un documento de texto; adjunta las imágenes en el cuadro de mensaje",
    "Opened in a terminal. It starts by reading .ondari/HANDOFF.md": "Abierto en una terminal. Empieza leyendo .ondari/HANDOFF.md",
    "Open it yourself": "Ábrelo tú", "Ondari couldn't open a terminal here. Run this:": "Ondari no pudo abrir una terminal aquí. Ejecuta esto:",
    "Tell normal Claude Code and Codex sessions about the round tables": "Avisar a las sesiones normales de Claude Code y Codex sobre las mesas",
    "Adds a short Ondari section to CLAUDE.md and AGENTS.md pointing to .ondari/CONTEXT.md (summary, decisions, your tasks, latest round table). Those two files are in Git, so you'll see the change when you commit.": "Agrega una sección corta de Ondari a CLAUDE.md y AGENTS.md que apunta a .ondari/CONTEXT.md (resumen, decisiones, tus tareas, última mesa). Esos dos archivos están en Git, así que verás el cambio al hacer commit.",
    "Starting…": "Iniciando…", "Working…": "Trabajando…",

    "Phone": "Teléfono", "Use Ondari from your phone": "Usar Ondari desde tu teléfono",
    "Your laptop keeps doing the work at home; the phone shows the round tables, lets you answer questions, tick your tasks and start new rounds. It goes through Tailscale, so it's private to your devices and nothing is opened to the internet.": "Tu laptop sigue trabajando en casa; el teléfono muestra las mesas, te deja responder preguntas, marcar tus tareas e iniciar rondas nuevas. Va por Tailscale, así que es privado entre tus dispositivos y no se abre nada a internet.",
    "Tailscale is on": "Tailscale está activo", "Tailscale is installed but not connected: open it and sign in.": "Tailscale está instalado pero no conectado: ábrelo e inicia sesión.",
    "Install Tailscale on this laptop and on your phone, signed in with the same account.": "Instala Tailscale en esta laptop y en tu teléfono, con la misma cuenta.",
    "Allow phone access": "Permitir acceso desde el teléfono", "port": "puerto", "Secure address so the phone can install the app:": "Dirección segura para que el teléfono pueda instalar la app:",
    "Set up https": "Configurar https", "Pair your phone": "Vincula tu teléfono", "Show pairing code": "Mostrar código", "Paired devices": "Dispositivos vinculados", "last used": "último uso", "Remove": "Quitar",
    "Notifications": "Notificaciones", "Get a phone notification when a round table finishes, has questions for you or hands you a task. Install the free ntfy app on the phone and subscribe to a private topic name; write the same name here. Only the project and table names and what happened are sent, never the conversation.": "Recibe una notificación cuando una mesa termina, tiene preguntas para ti o te asigna una tarea. Instala la app gratuita ntfy en el teléfono y suscríbete a un tema privado; escribe el mismo nombre aquí. Solo se envía el nombre del proyecto y de la mesa y qué pasó, nunca la conversación.",
    "e.g. ondari-alfredo-7f3k9": "p. ej. ondari-alfredo-7f3k9", "Test": "Probar", "Sent. Check your phone.": "Enviada. Revisa tu teléfono.", "Not sent: check the topic.": "No se envió: revisa el tema.",
    "Keep the laptop working": "Mantener la laptop trabajando", "Don't let Windows go to sleep while phone access is on": "No dejar que Windows se suspenda mientras el acceso desde el teléfono esté activo",
    "Leave the laptop plugged in. Closing the lid can still put it to sleep: in Windows, Control Panel → Power Options → \"Choose what closing the lid does\" → Do nothing (when plugged in).": "Deja la laptop conectada a la corriente. Cerrar la tapa aún puede suspenderla: en Windows, Panel de control → Opciones de energía → \"Elegir el comportamiento del cierre de la tapa\" → No hacer nada (con corriente).",
    "Asking Tailscale…": "Consultando a Tailscale…", "Remove this device? It will need a new pairing code.": "¿Quitar este dispositivo? Necesitará un código nuevo.",
    "On your phone, with Tailscale on, scan this or open the address. Valid for 10 minutes.": "En tu teléfono, con Tailscale activo, escanea esto o abre la dirección. Válido por 10 minutos.",
    "Tailscale isn't connected, so there's no address for the phone yet.": "Tailscale no está conectado, así que aún no hay dirección para el teléfono.",
    "Then in Chrome on the phone: ⋮ menu → Add to Home screen / Install app.": "Luego en Chrome del teléfono: menú ⋮ → Agregar a la pantalla principal / Instalar app.",

    "Your laptop keeps doing the work at home; the phone shows the round tables, lets you answer questions, tick your tasks and start new rounds. Only phones you pair can get in.": "Tu laptop sigue trabajando en casa; el teléfono muestra las mesas, te deja responder preguntas, marcar tus tareas e iniciar rondas. Solo entran los teléfonos que vincules.",
    "How the phone connects": "Cómo se conecta el teléfono", "recommended": "recomendado", "On": "Activo", "https ready": "https listo", "so the phone can install the app": "para que el teléfono pueda instalar la app",
    "Installed but not connected: open Tailscale and sign in.": "Instalado pero no conectado: abre Tailscale e inicia sesión.", "Install it on the laptop and the phone with the same account:": "Instálalo en la laptop y en el teléfono con la misma cuenta:",
    "Same Wi-Fi (home network)": "Misma red Wi-Fi (red de casa)", "Only at home. Works as a bookmark; the app can't be installed without https.": "Solo en casa. Funciona como marcador; la app no se puede instalar sin https.",
    "Another private network (ZeroTier, WireGuard, Netbird…)": "Otra red privada (ZeroTier, WireGuard, Netbird…)", "Accepts the usual private address ranges those use. Bookmark only, unless your VPN gives you https.": "Acepta los rangos de direcciones privadas que usan. Solo como marcador, salvo que tu VPN te dé https.",
    "Extra networks, e.g. 10.147.17.0/24": "Redes extra, p. ej. 10.147.17.0/24", "Public address (optional)": "Dirección pública (opcional)",
    "For a phone without Tailscale or another VPN. The address is on the internet: only paired phones get in, and the pairing page only exists while a code is shown on this laptop.": "Para un teléfono sin Tailscale ni otra VPN. La dirección está en internet: solo entran teléfonos vinculados, y la página para vincular solo existe mientras se muestra un código en esta laptop.",
    "No public address (recommended)": "Sin dirección pública (recomendado)", "Cloudflare quick tunnel (free, no account, new address each start)": "Túnel rápido de Cloudflare (gratis, sin cuenta, dirección nueva en cada inicio)",
    "Cloudflare tunnel with your own domain": "Túnel de Cloudflare con tu propio dominio", "An address I set up myself": "Una dirección que configuro yo",
    "Install cloudflared first:": "Primero instala cloudflared:", "Each time Ondari starts you get a new address, so pair again or use the new address.": "Cada vez que Ondari inicia obtienes una dirección nueva, así que vuelve a vincular o usa la dirección nueva.",
    "In the Cloudflare dashboard (Zero Trust → Networks → Tunnels) create a tunnel, add a public hostname pointing to": "En el panel de Cloudflare (Zero Trust → Networks → Tunnels) crea un túnel, agrega un nombre público que apunte a",
    "and copy its token. Adding Cloudflare Access to that hostname puts a login in front of it.": "y copia su token. Si agregas Cloudflare Access a ese nombre, pide inicio de sesión antes de entrar.",
    "token saved · paste to replace": "token guardado · pega para reemplazar", "Tunnel token": "Token del túnel", "Install ngrok first:": "Primero instala ngrok:", "Then once, with the token from your ngrok account:": "Luego una vez, con el token de tu cuenta de ngrok:",
    "Point your own tunnel or reverse proxy at": "Apunta tu túnel o proxy inverso a", "and write the public address here, so it appears in the QR code and notifications.": "y escribe aquí la dirección pública, para que aparezca en el código QR y en las notificaciones.",
    "Starts when phone access is on.": "Se inicia cuando el acceso desde el teléfono está activo.", "Starting the tunnel…": "Iniciando el túnel…",
    "Each address is paired separately.": "Cada dirección se vincula por separado.", "Addresses for the phone:": "Direcciones para el teléfono:", "can be installed as an app": "se puede instalar como app",
    "No address for the phone yet: turn on one of the connection options above.": "Aún no hay dirección para el teléfono: activa una de las opciones de conexión de arriba.",
    "On your phone, scan this or open one of the addresses. Valid for 10 minutes.": "En tu teléfono, escanea esto o abre una de las direcciones. Válido por 10 minutos.",

    "Paste the tunnel token from the Cloudflare dashboard first.": "Primero pega el token del túnel desde el panel de Cloudflare.",
    "cloudflared isn't installed. Windows: winget install --id Cloudflare.cloudflared": "cloudflared no está instalado. Windows: winget install --id Cloudflare.cloudflared",
    "ngrok isn't installed. Windows: winget install --id Ngrok.Ngrok, then: ngrok config add-authtoken <your token>": "ngrok no está instalado. Windows: winget install --id Ngrok.Ngrok, luego: ngrok config add-authtoken <tu token>",
    "The tunnel stopped.": "El túnel se detuvo.",

    "Connections": "Conexiones", "Connections…": "Conexiones…", "Same Wi-Fi": "Misma Wi-Fi", "Private network": "Red privada", "extra ranges": "rangos extra", "public address": "dirección pública",
    "Open:": "Abierto:", "Nothing is open.": "No hay nada abierto.", "Closed": "Cerrada", "Close after": "Cerrar después de", "Never": "Nunca", "1 hour": "1 hora", "4 hours": "4 horas", "12 hours": "12 horas", "1 day": "1 día", "1 week": "1 semana",
    "Closes in": "Se cierra en", "Starts when this access is on.": "Se inicia cuando este acceso está activo.", "No address yet: open at least one way to connect.": "Aún no hay dirección: abre al menos una forma de conectarse.", "Off": "Apagado",
    "Open only what you need. Your own devices must be paired once (Settings → Phone); guests need the link you create for them (Share). Everything here can be closed again at any time.": "Abre solo lo que necesites. Tus dispositivos se vinculan una vez (Configuración → Teléfono); los invitados necesitan el enlace que les creas (Compartir). Todo se puede volver a cerrar cuando quieras.",
    "My devices": "Mis dispositivos", "Guests": "Invitados", "Access": "Acceso", "Not connected": "No conectado", "Not installed": "No instalado", "only at home": "solo en casa",
    "Extra ranges": "Rangos extra", "e.g. 10.147.17.0/24": "p. ej. 10.147.17.0/24", "Public address": "Dirección pública", "reachable from the internet": "accesible desde internet", "Addresses": "Direcciones",
    "Install what a public address needs once: Cloudflare →": "Instala una vez lo que necesita una dirección pública: Cloudflare →", "and": "y", "The free ngrok plan may allow only one address at a time.": "El plan gratuito de ngrok puede permitir solo una dirección a la vez.",
    "How guests can connect is set in Connections.": "Cómo se conectan los invitados se configura en Conexiones.",
    "No address for guests yet: turn on guest access and open at least one way to connect in Connections.": "Aún no hay dirección para invitados: activa el acceso de invitados y abre al menos una forma de conectarse en Conexiones.",

    "Cloudflare quick tunnel": "Túnel rápido de Cloudflare",

    "No AIs: a space just for people (you and your guests)": "Sin IA: un espacio solo para personas (tú y tus invitados)",
    "Notes, documents, images, tasks, decisions and conversations with guests, without Claude or ChatGPT. You can turn the AIs on later in Project settings.": "Notas, documentos, imágenes, tareas, decisiones y conversaciones con invitados, sin Claude ni ChatGPT. Puedes activar las IA después en Configuración del proyecto.",
    "AIs in this project": "IA en este proyecto", "Off: only people write here. Nothing is sent to Claude or ChatGPT.": "Desactivadas: aquí solo escriben personas. No se envía nada a Claude ni a ChatGPT.",
    "On: Claude, ChatGPT and your other AIs work in this project.": "Activadas: Claude, ChatGPT y tus otras IA trabajan en este proyecto.",
    "Write a message… Paste or drop images and documents. (Ctrl+Enter to send)": "Escribe un mensaje… Pega o arrastra imágenes y documentos. (Ctrl+Enter para enviar)",

    "No summary yet. Write one.": "Aún no hay resumen. Escribe uno.", "Things you have to do in this project.": "Lo que tienes que hacer en este proyecto.", "No decisions recorded yet.": "Aún no hay decisiones registradas.",

    "Project default": "Lo del proyecto", "AIs on in this table": "IA activadas en esta mesa", "No AIs in this table": "Sin IA en esta mesa", "AIs in this round table": "IA en esta mesa",
    "No AIs in this table: only people write here.": "Sin IA en esta mesa: aquí solo escriben personas.", "AIs on in this table.": "IA activadas en esta mesa.",

    "This is the default for every round table; each table can change it with its 🤖 menu.": "Es lo predeterminado para cada mesa; cada mesa puede cambiarlo con su menú 🤖.",

    "Where to create the project folder": "Dónde crear la carpeta del proyecto", "The folder with your code": "La carpeta con tu código", "Browse…": "Examinar…",
    "Will link:": "Se vinculará:", "Choose the folder with your code.": "Elige la carpeta con tu código.", "The project will be created in:": "El proyecto se creará en:",
    "No code folder is created. The project is kept in Ondari's data folder:": "No se crea carpeta de código. El proyecto se guarda en la carpeta de datos de Ondari:",
    "You can link a folder later in Project settings → Code.": "Puedes vincular una carpeta después en Configuración del proyecto → Código.",
    "Created in": "Creado en", "Created in Ondari's data folder": "Creado en la carpeta de datos de Ondari",
    "Where it's saved": "Dónde se guarda", "Open": "Abrir", "Ondari data": "Datos de Ondari", "Folder": "Carpeta",

    "Saved ✓": "Guardado ✓",

    "New messages": "Mensajes nuevos",

    "■ Stop": "■ Detener", "Stop this round after the answer being written now": "Detener esta ronda después de la respuesta que se está escribiendo",
    "Sent. The next AI in this round reads it; if the round ends first, they answer it right after.": "Enviado. La siguiente IA de esta ronda lo lee; si la ronda termina antes, lo responden enseguida.",
    "The table is working. Your message joins the conversation now and the next AI reads it.": "La mesa está trabajando. Tu mensaje entra a la conversación ya y la siguiente IA lo lee.",
    "The table is working… You can still write: the next AI reads your message.": "La mesa está trabajando… Puedes seguir escribiendo: la siguiente IA lee tu mensaje.",
    "Stopping after the current answer…": "Deteniendo después de la respuesta actual…", "follow-up": "seguimiento",

    "https works:": "https funciona:", "not set up yet: needed so the phone can install the app": "aún no configurado: hace falta para que el teléfono pueda instalar la app",
    "https not set up (Settings → Phone)": "https sin configurar (Configuración → Teléfono)",

    "taking turns": "por turnos", "Who goes first": "Quién empieza",
    "Take turns: each round a different AI starts (all equal)": "Por turnos: en cada ronda empieza una IA distinta (todas iguales)",
    "Random order every round": "Orden al azar en cada ronda", "Always in seat order (as listed under Seats)": "Siempre en el orden de los asientos (como están en Asientos)",
    "Applies to rounds, debates (each debate round is opened by the next AI), independent answers, quick answers, images and Team up's planner. @mentions and \"First seat only\" always follow your choice.": "Se aplica a rondas, debates (cada ronda del debate la abre la siguiente IA), respuestas independientes, respuestas rápidas, imágenes y quien planea en Trabajo en equipo. Las @menciones y \"Solo el primer asiento\" siempre siguen lo que elijas.",
    "First seat only (seat order)": "Solo el primer asiento (orden de asientos)",

    // import
    "Import from Claude or ChatGPT": "Importar desde Claude o ChatGPT",
    "Request a data export in each app's settings. You'll get a .zip by email. Paste the full path to the .zip (or to conversations.json) below. The file is read here on your PC.": "Solicita una exportación de datos en la configuración de cada app. Recibirás un .zip por correo. Pega abajo la ruta completa del .zip (o de conversations.json). El archivo se lee aquí en tu PC.",
    "Claude projects": "Proyectos de Claude",
    "Becomes a Ondari project with its instructions and documents.": "Se convierte en un proyecto de Ondari con sus instrucciones y documentos.",
    "Chats": "Chats", "Filter by title…": "Filtrar por título…", "Add selected to project": "Agregar los seleccionados al proyecto",
    "Select at least one chat": "Selecciona al menos un chat",
    "Long chats use a lot of context. After importing, press": "Los chats largos ocupan mucho contexto. Después de importar, presiona",
    "next to a file to have a seat condense it.": "junto a un archivo para que un asiento lo resuma.",

    // sharing (host)
    "Share this round table": "Compartir esta mesa redonda",
    "Guests open a link in their browser. They start": "Los invitados abren un enlace en su navegador. Empiezan en",
    "read-only": "solo lectura",
    ", and you approve if they ask to participate or to see the project files. The AIs only answer a guest when you press": ", y tú apruebas si piden participar o ver los archivos del proyecto. Las IA solo responden a un invitado cuando presionas",
    ", and guests can never trigger file edits.": ", y los invitados nunca pueden provocar ediciones de archivos.",
    "Turn on guest access": "Activar acceso de invitados", "Turn off guest access": "Desactivar acceso de invitados",
    "For someone in another city: you both install": "Para alguien en otra ciudad: ambos instalan",
    "(free), and you share this computer with them from the Tailscale admin page. Details in the README. Windows may ask to allow Ondari through the firewall: allow it.": "(gratis), y tú compartes esta computadora con esa persona desde la página de administración de Tailscale. Detalles en el README. Windows puede pedir permitir Ondari en el firewall: permítelo.",
    "No network address found. Is Tailscale running?": "No se encontró una dirección de red. ¿Está abierto Tailscale?",
    "Invite someone": "Invitar a alguien", "Their name": "Su nombre", "Create link": "Crear enlace", "Copy link": "Copiar enlace",
    "Can participate": "Puede participar", "Can see project files": "Puede ver los archivos del proyecto",
    "can participate": "puede participar", "revoked": "revocado", "not opened yet": "aún no lo abre",
    "No guests yet.": "Aún no hay invitados.", "Write their name first": "Primero escribe su nombre",
    "No address available": "No hay dirección disponible",
    "Link copied. Send it privately: anyone with it can view.": "Enlace copiado. Envíalo en privado: cualquiera que lo tenga puede ver.",
    "Tailscale name": "Nombre de Tailscale", "Tailscale IP": "IP de Tailscale", "Local network": "Red local",

    // guest page
    "Connecting…": "Conectando…", "Disconnected": "Desconectado", "About this project": "Sobre este proyecto",
    "Nothing here yet. New messages appear automatically.": "Aún no hay nada. Los mensajes nuevos aparecen solos.",
    "You're viewing this round table. New messages appear automatically.": "Estás viendo esta mesa redonda. Los mensajes nuevos aparecen solos.",
    "Ask to participate": "Pedir participar", "Ask to see project files": "Pedir ver los archivos del proyecto",
    "Waiting for approval…": "Esperando aprobación…", "Project files are private.": "Los archivos del proyecto son privados.",
    "Project files:": "Archivos del proyecto:", "host": "anfitrión",
    "Write to the table… (Ctrl+Enter to send)": "Escribe a la mesa… (Ctrl+Enter para enviar)",

    "About": "Acerca de", "Back": "Volver",
    "Claude and ChatGPT at one table, on your own computer.": "Claude y ChatGPT en la misma mesa, en tu propia computadora.",
    "Free for noncommercial use under the PolyForm Noncommercial License 1.0.0.": "Gratis para uso no comercial bajo la Licencia PolyForm Noncommercial 1.0.0.",
    "Built with Claude Opus 5.5 by Anthropic.": "Hecho con Claude Opus 5.5 de Anthropic.",
    "Ondari is an independent project. It is not affiliated with, endorsed by, or sponsored by Anthropic, OpenAI, Google or any other AI provider. Claude and Claude Code are trademarks of Anthropic; ChatGPT and Codex are trademarks of OpenAI; Gemini and Antigravity are trademarks of Google. Ondari only runs the official tools and APIs you set up yourself.": "Ondari es un proyecto independiente. No está afiliado, respaldado ni patrocinado por Anthropic, OpenAI, Google ni ningún otro proveedor de IA. Claude y Claude Code son marcas de Anthropic; ChatGPT y Codex son marcas de OpenAI; Gemini y Antigravity son marcas de Google. Ondari solo ejecuta las herramientas y API oficiales que tú configuras.",
    "Make a project for each thing you're building. Give it instructions, notes, imported chats and a linked code folder. Then ask a question, and the seats answer in turn, each one reading the others.": "Crea un proyecto para cada cosa que estés construyendo. Dale instrucciones, notas, chats importados y una carpeta de código vinculada. Luego pregunta algo y los asientos responden por turnos, cada uno leyendo a los demás.",
    "My project": "Mi proyecto",

    // server messages shown to people
    "This invite link isn't valid anymore. Ask the host for a new one.": "Este enlace de invitación ya no es válido. Pide uno nuevo al anfitrión.",
    "You can read this round table. Ask the host to let you participate.": "Puedes leer esta mesa redonda. Pide al anfitrión que te deje participar.",
    "The host hasn't shared the project files with you.": "El anfitrión no ha compartido contigo los archivos del proyecto.",
    "One moment, you're sending too fast.": "Un momento, estás enviando muy rápido.",
    "Message too long (max 4,000 characters).": "Mensaje demasiado largo (máximo 4000 caracteres).",
    "Only Tailscale or local-network connections are allowed.": "Solo se permiten conexiones por Tailscale o red local.",
  };
  const PATTERNS = [
    [/^Final: (.+)$/, "Final: $1"],
    [/^Commit \((\d+)\)$/, "Commit ($1)"],
    [/^Commit (\d+)$/, "Commit $1"],
    [/^Team up: (.+)$/, "En equipo: $1"],
    [/^Imported (\d+): (.+?)( · already here: (.+))?$/, (m, n, a, _, b) => "Se importaron " + n + ": " + a + (b ? " · ya estaban: " + b : "")],
    [/^Nothing new to import · already here: (.+)$/, "No hay nada nuevo que importar · ya estaban: $1"],
    [/^Will link: (.+)$/, "Se vinculará: $1"],
    [/^(\d+) project:$/, "$1 proyecto:"],
    [/^(\d+) projects:$/, "$1 proyectos:"],
    [/^API key$/, "Clave de API"],
    [/^API key \((.+)\)$/, "Clave de API ($1)"],
    [/^Tailscale name: (.+)$/, "Nombre de Tailscale: $1"],
    [/^Tailscale IP: (.+)$/, "IP de Tailscale: $1"],
    [/^Local network: (.+)$/, "Red local: $1"],
    [/^(.+) is thinking…$/, "$1 está pensando…"],
    [/^(.+) are thinking…$/, "$1 están pensando…"],
    [/^(.+) is writing the final answer, thinking…$/, "$1 está escribiendo la respuesta final…"],
    [/^(.+) is writing a brief…$/, "$1 está escribiendo un resumen…"],
    [/^(.+) is planning the work, thinking…$/, "$1 está planificando el trabajo…"],
    [/^(.+) is working on their part, thinking…$/, "$1 está trabajando en su parte…"],
    [/^(.+) is combining the parts, thinking…$/, "$1 está uniendo las partes…"],
    [/^round (\d+)$/, "ronda $1"],
    [/^asks to participate in$/, "pide participar en"],
    [/^asks to see the project files of$/, "pide ver los archivos del proyecto de"],
    [/^seen (.+)$/, "visto $1"],
    [/^Will create: (.+)$/, "Se creará: $1"],
    [/^Added (\d+) chats$/, "Se agregaron $1 chats"],
    [/^Connected (.+)$/, "Conectado $1"],
    [/^Created (.+) \(original turned off\)$/, "Se creó $1 (original desactivado)"],
    [/^(\d+) models found; click the model box to pick one$/, "Se encontraron $1 modelos; haz clic en el campo de modelo para elegir"],
    [/^(.+) · can participate$/, "$1 · puede participar"],
    [/^(.+) · read-only$/, "$1 · solo lectura"],
    [/^(.+) decides when the AIs answer\.$/, "$1 decide cuándo responden las IA."],
    [/^Delete (.+)\?$/, "¿Eliminar $1?"],
    [/^Context sent to each seat: ([\d,.]+) chars \(~([\d,.]+) tokens\) · (\d+) knowledge · (\d+) code files$/, "Contexto enviado a cada asiento: $1 caracteres (~$2 tokens) · $3 de conocimiento · $4 archivos de código"],
    [/^Folder: (.+)$/, "Carpeta: $1"],
    [/^(\d+) shown$/, "$1 mostrados"],
    [/^(\d+) chats$/, "$1 chats"],
    [/^(\d+) msgs$/, "$1 mensajes"],
    [/^(\d+) docs$/, "$1 documentos"],
    [/^Delete project "(.+)" and all its round tables and notes\? This can't be undone\.$/, "¿Eliminar el proyecto \"$1\" con todas sus mesas redondas y notas? No se puede deshacer."],
    [/^⎇ (.+) · (\d+) uncommitted changes · last: (.*)$/, "⎇ $1 · $2 cambios sin confirmar · último: $3"],
    [/^⎇ (.+) · clean · last: (.*)$/, "⎇ $1 · limpio · último: $2"],
  ];

  function pick() {
    let p = "auto";
    try { p = localStorage.getItem("rt-lang") || "auto"; } catch (e) {}
    if (p === "es" || p === "en") return p;
    for (const l of (navigator.languages || [navigator.language || "en"])) {
      const b = String(l).slice(0, 2).toLowerCase();
      if (b === "es" || b === "en") return b;
    }
    return "en";
  }
  const LANG = pick();
  document.documentElement.lang = LANG;

  function tr(s) {
    if (LANG !== "es" || typeof s !== "string") return s;
    const k = s.trim();
    if (!k) return s;
    if (Object.prototype.hasOwnProperty.call(ES, k)) return s.replace(k, ES[k]);
    for (const [re, rep] of PATTERNS) if (re.test(k)) return s.replace(k, k.replace(re, rep));
    return s;
  }
  // Never translate conversation content or anything the person typed.
  const SKIP = ".bubble, pre, code, textarea, .notr, #sessTitle";
  function walk(root) {
    if (LANG !== "es" || !root) return;
    if (root.nodeType === 3) {
      const p = root.parentElement;
      if (p && !p.closest(SKIP)) { const t = tr(root.nodeValue); if (t !== root.nodeValue) root.nodeValue = t; }
      return;
    }
    if (root.nodeType !== 1 || root.closest(".bubble")) return;
    // hint text (placeholder/title) is interface text even on boxes whose typed content we never touch
    for (const a of ["placeholder", "title"]) {
      if (root.hasAttribute && root.hasAttribute(a)) { const v = root.getAttribute(a), t = tr(v); if (t !== v) root.setAttribute(a, t); }
    }
    if (root.closest(SKIP)) return;
    for (const c of root.childNodes) walk(c);
  }
  const obs = new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === "characterData") walk(m.target);
      else if (m.type === "attributes") walk(m.target);
      else m.addedNodes.forEach(walk);
    }
  });
  function start() {
    walk(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title"] });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);

  for (const f of ["alert", "confirm", "prompt"]) {
    const orig = window[f].bind(window);
    window[f] = (msg, ...rest) => orig(tr(msg), ...rest);
  }
  window.RT_LANG = LANG;
  window.tr = tr;
  window.rtLangPref = () => { try { return localStorage.getItem("rt-lang") || "auto"; } catch (e) { return "auto"; } };
  window.rtSetLang = p => { try { localStorage.setItem("rt-lang", p); } catch (e) {} location.reload(); };
})();
