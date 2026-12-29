---
title: 'El criterio no se delega: cómo desarrollo software con agentes de IA'
description: 'Cómo mantengo e inicio proyectos, qué estándares de código sigo y por qué elegí esta metodología y no otra.'
topics: ['Claude Code', 'Agent Skills', 'Methodology', 'Software Lifecycle', 'Implementation']
date: 2026-12-25
---

## Introducción

El miedo a que la IA borre nuestra profesión suele tapar otra cosa: la resistencia a cambiar de hábito. La comunidad está partida entre quienes ven el fin de una salida laboral y quienes intentan acomodarse al nuevo ritmo. Yo elegí adaptarme, y este texto cuenta cómo lo estoy haciendo.

Durante un tiempo me aferré al orgullo de "escribir código de verdad", hasta que recordé que programar nunca fue memorizar sintaxis. Llevamos años saltando entre [GitHub](https://github.com), [StackOverflow](https://stackoverflow.com) y [Sourcegraph](https://sourcegraph.com) para armar piezas que no teníamos en la cabeza. Ahora esa referencia llega al instante.

El riesgo real está en soltar el volante. Los agentes son excelentes para darte la razón; si el repo carece de patrones, paradigmas o una arquitectura clara, repiten el desorden hasta volverlo inmanejable. En proyectos para clientes, delegar a ciegas es un error. Pasamos del chat en el navegador a la terminal y luego al editor. Me costó quitarme esa venda, pero el oficio solo cambió de velocidad. No hace falta perseguir cada lanzamiento semanal: elige un camino, tus herramientas y un flujo que puedas sostener.

## Metodología de software

Entre charlas y podcasts me topé con [Matt Pocock](https://github.com/mattpocock) ([AI Hero](https://aihero.dev)). Antes de que existieran las *skills*, ya defendía una idea incómoda: los agentes no son buenos por sí solos; los vuelves útiles con reglas explícitas y registrando cada error que cometen.

Probé alternativas como RPI o esquemas de *software factory* centrados en determinismo estricto, pero todavía no quiero subir ahí. Me interesa el *human in the loop*, seguir dentro del ciclo y fijar mi propio determinismo sin perder control. Sobre esa base adapté SDD y el SDLC tradicional, apoyándome en las *skills* de [mattpocock/skills](https://github.com/mattpocock/skills).

### Aclaración de la idea (Grill me)

`grill-me` pegó fuerte porque obligar al agente a interrogar tu idea aclara mucho el terreno. El fallo está en cederle la entrevista. Tú mandas; el agente es una segunda voz. Tú decides hasta dónde escalar el alcance y dónde cortar.

Que las sesiones lleguen a 50 o 60 preguntas cansa a cualquiera, pero casi nadie se pregunta cuál era el corte real. En el ciclo de software, este paso solo define qué quieres construir. Confundirlo con planeación es el primer tropiezo.

### Planeación y especificaciones

La especificación (*spec*) resume el problema, las historias de usuario y la solución. No es un plan técnico paso a paso: aclara el destino, aunque *Implementation Decisions* sirve para acotar cómo se resolverá.

Mi adaptación de `to-spec` se llama `writing-specs` y cambia dos cosas:

1. **Cero dependencias de setup:** funciona sin configuración previa en cualquier repo.
2. **Idioma y *tracker* sin adivinar:** escribe el cuerpo en el idioma de la charla, conserva los títulos en inglés y pregunta qué gestor de tareas usar, porque GitHub no siempre es el destino.

### Fragmentación en tickets

Partir la *spec* en piezas pequeñas permite digerir las decisiones técnicas que el agente va tomando sobre la marcha.

En `to-tickets` eliminé la exigencia de correr `/setup-matt-pocock-skills` y sumé un paso 5 que rastrea pistas en el repo, resume lo hallado y pregunta antes de asumir. No pretendo "superar" el diseño original de Matt —lo pensó para su cabeza—, solo ajustar el mío.

### Implementación

Para ejecutar tickets armé mi propia versión de `implement` a partir de `implement` e `implement-spec` de [mattpocock/skills](https://github.com/mattpocock/skills), sumando piezas de [Superpowers](https://github.com/obra/superpowers) (ejecución de planes), el skill `architect` de [Lauren Tan / pstack](https://github.com/cursor/plugins/blob/main/plugins/pstack/skills/architect/SKILL.md) (diseño arquitectónico) y [ECC](https://github.com/affaan-m/ecc) —en concreto [prp-implement.md](https://github.com/affaan-m/ecc/blob/main/commands/prp-implement.md), basado en los PRPs de Wirasm—.

Los cambios apuntan directo a la revisión humana:

- **Rastreo y lectura:** busca el *tracker* en `AGENTS.md`, `CLAUDE.md`, `docs/agents/issue-tracker.md` o `git remote` —y si no cuadra, pregunta—. Trata los tickets como solo lectura.
- **Frontera de trabajo:** en specs o planes con sub-tickets expone primero los que no tienen bloqueadores, propone inicio y pregunta si ejecutar uno o la cadena completa.
- **Dudas en una ronda:** lee el código y los estándares antes de tocar nada; solo pregunta lo que el repo no resuelve y cuesta caro revertir (ambigüedades, dos arquitecturas con sus *trade-offs* o *seams* de prueba).
- **Ramas sin commits automáticos:** si está en `main`, abre rama según la convención (consultando si hay cambios sucios). Nunca hace *commit* ni abre PR: deja el *diff* listo para revisión.
- **TDD acotado:** prueba comportamiento por la interfaz pública en los *seams* pactados, sin tests atados a la implementación ni relleno por cobertura. Si no hay conducta que demostrar, omite la prueba.
- **Cierre y reporte:** al pasar la suite, corre `code-review` (o un subagente limpio) contra la *spec*, espera qué hallazgos corregir y entrega un reporte breve en mi idioma con rama, pruebas, decisiones sobre la marcha y pendientes.

## Anti-slop

Todo se reduce a criterio. Un agente no trae de fábrica un concepto sólido de arquitectura, patrones o límites; por más que le pidas mal las cosas, va a seguir escribiendo mal.

> "Tiene razón. Y así debe ser. En este mundo con un avance constante, busca lo que te guste y adáptalo a tus preferencias."
> — Joan Sebastián Castro García, respondiéndole a un colega

Compartir ese criterio importa todavía más si logras expresar lo que piensas.

En su charla con Matt Pocock ([LIVE: Poteto (creator of pstack) on shipping 1,000's of PR's a month at SpaceX](http://www.youtube.com/watch?v=MN9dGgmLyso)), Lauren Tan (*poteto*) llevó el debate de la *software factory* hacia una cocina Michelin: el valor no está en picar más rápido, sino en afilar cuchillos, ordenar estaciones y diseñar el entorno.

> _"Como chef, no estás cocinando todo tú mismo; estás organizando la cocina, cuidando los ingredientes y respondiendo por el resultado final."_
> _— Lauren Tan (*poteto*), en conversación con Matt Pocock_

Imagina a cocineros robots que tiran cáscaras al piso o dejan sartenes sucias: eso no se corrige con un manual de 50 páginas. Hacen falta balanzas, termómetros, pruebas de sabor y estaciones separadas. Ascendimos a chefs: dejamos la espátula y el corte de tomates para decidir qué entra en la carta, probar cómo responde la clientela y ajustar el menú. Quien empieza igual necesita entender qué pasa por debajo, practicar construyendo y revisar con criterio para no depender a ciegas.

Además el equipo de Go plantea en [The Go Blog: LLM Era](https://go.dev/blog/llm-era): el valor sigue estando en el criterio de ingeniería y en los sistemas que sostienen el código, no en el volumen de texto generado.

### Estándares de código

Mi estándar base define lo que el agente y yo mantenemos en mente al escribir y revisar. Un archivo debe leerse como un cuento con narrativa detrás, no como un rompecabezas de piezas sueltas. En la cocina, son las estaciones separadas y los termómetros antes de emplatar.

- **KISS y DRY:** priorizo la solución más simple que funcione, evito optimizaciones prematuras y extraigo repetición real —no abstracciones especulativas ni *copy-paste* que deriva—.
- **Organización:** responsabilidad única por archivo y cortes cuando el tamaño o las mezclas dificultan la lectura.
- **Orden del archivo:** público arriba, privado abajo; métodos pegados a su tipo y sin intercalar funciones con sus *helpers*.
  1. *Imports* agrupados y ordenados (estándar, terceros, internos)
  2. Constantes
  3. Tipos y estructuras
  4. API pública
  5. *Helpers* internos
- **Comentarios:** cero comentarios de relleno. El código debe explicarse por nombres, tipos y estructura. Solo conservo una línea si algo externo (librería, plataforma o protocolo) obliga a ese comportamiento, además de licencias o directivas de herramienta.

_*NOTA*: Es una base, se extiende según el proyecto mediante la retroalimentación que veremos más adelante._

### Estándares de testing

Me apoyo en [Kent C. Dodds — Write Tests](https://kentcdodds.com/blog/write-tests), pero aprieto más el criterio práctico. Hoy los *unit tests* me parecen en gran medida prescindibles: los agentes detectan por sí mismos buena parte de los fallos locales, mientras que integración y E2E involucran al humano al validar *features*, *bugs* y *refactors*.

- **La compuerta:** antes de escribir un test, nombro el *bug* plausible que atraparía y que tipos, *linting* o el resto de pruebas pasarían por alto. Cero tests nuevos es un resultado válido si se justifica en una línea. La cobertura es un mapa, nunca una meta.
- **Nivel por defecto:** integración contra la interfaz pública y colaboradores reales; *mocks* solo para lo incontrolable (APIs externas, pagos, correo, tiempo o aleatoriedad). Unitario solo si hay lógica compleja aislada que sea inviable cubrir por integración.
- **Tests válidos vs. rechazados:** nombre orientado a conducta, expectativa independiente y resistente al *refactor*. Rechazo tests tautológicos, acoplados a implementación, de mera presencia, redundantes o inflados por cobertura.

### Reglas

Las reglas bajan el criterio a restricciones concretas por lenguaje para cerrar patrones de mala práctica antes de que el agente los repita. Mantengo ese catálogo en [joansgarcia/skills — rules](https://github.com/joansgarcia/skills/tree/main/rules).

### Retroalimentación

La retroalimentación real no consiste en regañar al agente ni en inflar `AGENTS.md` con promesas que nadie lee. Si un agente repite el mismo tropiezo o tarda veinte llamadas buscando un archivo, el fallo está en el entorno, no en su buena voluntad. Por eso me conecta tanto el enfoque de `/retro` de [Matt Pocock](https://aihero.dev/skills-retro): leer el registro de la sesión difícil, aislar el roce concreto y proponer cambios sin tocar el código a ciegas.

Solo lo disparo cuando la sesión dolió de verdad —un *bug* colado, búsquedas eternas, un descuido del revisor— y siempre bajo aprobación humana, porque los *auto-hooks* agresivos también rompen cambios buenos. En mi flujo, el orden de las piezas importa:

- **Clasificación antes de escribir:** lo mecánico va a una prueba, *lint*, tipo o *hook* que falle de verdad; el criterio va a las normas del revisor (`CODING_STANDARDS.md`), nunca a engordar `CLAUDE.md` ni a fingir memoria.
- **Poda y evidencia:** si una regla no nació de un momento real de la sesión, se descarta; si una restricción ya no aporta, se borra.

## Code Review

Dejar de revisar a mano el código de un agente todavía no tiene sentido. La base de [Matt Pocock](https://aihero.dev/skills-code-review) separa **Standards** y **Spec** en subagentes limpios para evitar el sesgo de confirmación, sumando la base de *smells* de Fowler, la petición de revisión de [Superpowers](https://github.com/obra/superpowers/blob/main/skills/requesting-code-review/SKILL.md) y el enfoque de [Anthropic](https://github.com/anthropics/knowledge-work-plugins/blob/main/engineering/skills/code-review/SKILL.md).

Mi adaptación agrega un tercer eje, **Bugs**, porque me interesa cazar fallos que rompan producción antes de aprobar un *merge*:

- **Alcance acotado al diff:** fija base, archivos tocados y rangos; lo preexistente solo entra si el cambio lo vuelve alcanzable, y lo que ya impone el *linter* se omite.
- **Tres subagentes en paralelo:** **Standards** (reglas del repo y *smells*), **Spec** (cumplimiento y *scope creep* contra la especificación) y **Bugs** (nulos, *races*, *off-by-one*, seguridad, rendimiento y tipos).
- **Decisión humana al final:** un solo listado agrupado por eje y severidad, sin inventar hallazgos, y yo elijo qué corregir antes de tocar el árbol.

## Conclusión

Los agentes de IA no reemplazan el criterio; lo dejan al descubierto. Los fundamentos hoy pesan más que nunca porque el código es el entorno donde trabaja el agente. Como no tiene memoria real, un repositorio descuidado acelera el desorden y lo obliga a repetir los mismos errores.

Tampoco existe una fórmula rígida para leer o delegar. En exploraciones rápidas o MVPs puede tener sentido no leer cada línea, pero cuando el sistema crece y pierdes el modelo mental, intentar salir a punta de *prompts* te mete en una espiral difícil de sostener. Por eso tampoco hace falta comprar el humo ni el curso de $200 de turno: usa lo que te sirva, arma tu propio criterio y construye algo que tenga sentido para tu contexto.
