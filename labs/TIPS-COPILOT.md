# Tips de Copilot para los laboratorios

Esta guía resume qué debes tener presente al realizar los laboratorios de [M01](M01-copilot-primeros-pasos/) a [M05](M05-copilot-intermedio/). Copilot puede acelerar la búsqueda, la explicación y la edición, pero no sustituye la revisión ni una comprobación externa.

## Regla general

Antes de aceptar cualquier resultado:

- Define el objetivo, el contexto necesario y los criterios de aceptación.
- Adjunta solo los ficheros relevantes; evita datos personales, claves y secretos.
- Contrasta la respuesta contra el código, los tests, `curl`, `psql`, el navegador, `git diff` o la política de negocio.
- Revisa siempre el resultado completo: cada archivo, cada salto de una edición y cada comando ejecutado por un agente.
- No uses como valor esperado un resultado obtenido leyendo la misma implementación defectuosa.
- Conserva la trazabilidad entre petición, especificación, cambio, test y pull request.

---

## M01 - Primeros pasos

| Laboratorio | Tip principal |
|---|---|
| [Del autocompletado al agente](M01-copilot-primeros-pasos/00-del-autocompletado-al-agente.md) | Usa la forma menos autónoma que resuelva la tarea: autocompletado para completar, Ask para explicar, Edit para cambios acotados y Agent para cambios con varios pasos. |
| [Entorno y primer chat](M01-copilot-primeros-pasos/01-lab-entorno-y-primer-chat.md) | Comprueba la primera respuesta contra el sistema en marcha y contra la API real, no solo contra el texto del modelo. |
| [Sugerencias en línea](M01-copilot-primeros-pasos/02-lab-sugerencias-en-linea.md) | Escribe un comentario-contrato claro con formatos, casos límite y convención de unidades; revisa la sugerencia antes de aceptarla. |
| [Siguiente edición](M01-copilot-primeros-pasos/03-lab-siguiente-edicion.md) | Tras un cambio inicial, revisa cada edición sugerida y rechaza los saltos incorrectos o innecesarios. |
| [Preguntar al código](M01-copilot-primeros-pasos/04-lab-preguntar-al-codigo.md) | Pide una explicación verificable y usa `psql` o la API para comprobar cálculos reales. |
| [Tres formas de pedir](M01-copilot-primeros-pasos/05-lab-tres-formas-de-pedir.md) | Un buen prompt incluye objetivo, contexto y criterios medibles; evita comandos ambiguos o una sola petición sin resultados verificables. |
| [Alucinaciones](M01-copilot-primeros-pasos/06-lab-alucinaciones.md) | Exige referencias al código cuando la respuesta afirma que existe un endpoint o una regla; si no existe, indícalo y detén la suposición. |
| [Confidencialidad](M01-copilot-primeros-pasos/07-lab-confidencialidad-y-exclusiones.md) | Antes de adjuntar o pegar contenido, elimina claves, datos personales y secretos; revisa qué archivos excluye la organización. |
| [Edit frente a Agent](M01-copilot-primeros-pasos/08-lab-edit-frente-a-agent.md) | Prefiere Edit para alcance acotado y revisable; usa Agent solo cuando el objetivo requiere búsqueda, cambios coordinados y ejecución. |

**Lo que debes recordar:** Copilot acelera, pero tú decides qué se acepta y qué queda en el repositorio.

---

## M02 - Contexto y personalización

| Laboratorio | Tip principal |
|---|---|
| [El contexto cambia el diff](M02-contexto-y-personalizacion/00-el-contexto-cambia-el-diff.md) | Compara el mismo prompt con distinto contexto y explica qué información cambió el resultado. |
| [Instrucciones del repositorio](M02-contexto-y-personalizacion/01-lab-instrucciones-del-repositorio.md) | Escribe reglas cortas, comprobables y específicas, por ejemplo céntimos, identificadores, SQL parametrizado y errores `HttpError`. |
| [Instrucciones por ruta](M02-contexto-y-personalizacion/02-lab-instrucciones-por-ruta.md) | Limita cada `applyTo` a las rutas que cumplen la regla; un patrón demasiado amplio crea cambios incorrectos. |
| [Prompt files](M02-contexto-y-personalizacion/03-lab-prompt-files.md) | Guarda tareas repetibles como `/nombre` con variables y pruébalas con al menos dos casos reales. |
| [Codebase frente a File](M02-contexto-y-personalizacion/04-lab-codebase-frente-a-file.md) | Usa `#file` cuando ya conoces la ubicación y `#codebase` solo cuando debes localizar o relacionar varias piezas. |
| [Con y sin contexto](M02-contexto-y-personalizacion/05-lab-con-y-sin-contexto.md) | Mide el efecto del contexto con tests o resultados observables, no solo con una impresión subjetiva. |
| [Documentación fuente de verdad](M02-contexto-y-personalizacion/06-lab-documentacion-fuente-de-verdad.md) | Adjunta la documentación funcional y determina quién manda cuando no coincide con el código. |
| [Biblioteca de prompts](M02-contexto-y-personalizacion/07-lab-biblioteca-de-prompts.md) | Revisa, prueba y versiona los prompts compartidos como código; evita prompts largos que nadie pueda mantener. |
| [Diagrama del flujo de compra](M02-contexto-y-personalizacion/08-lab-diagrama-del-flujo-de-compra.md) | Verifica cada flecha del diagrama Mermaid contra el código y una compra real. |

**Lo que debes recordar:** escribe una vez las reglas del equipo, adjunta solo el contexto útil y mide el resultado.

---

## M03 - Requisito a pull request

| Laboratorio | Tip principal |
|---|---|
| [De la petición al merge](M03-del-requisito-a-la-pr/00-de-la-peticion-al-merge.md) | Cada paso —pregunta, especificación, plan, cambio, revisión y prueba— necesita una comprobación independiente. |
| [Preguntas aclaratorias](M03-del-requisito-a-la-pr/01-lab-preguntas-aclaratorias.md) | Separa reglas ya conocidas del sistema de decisiones que solo puede confirmar el negocio. |
| [Especificación desde un issue](M03-del-requisito-a-la-pr/02-lab-especificacion-desde-un-issue.md) | Convierte requisito, reglas y criterios de aceptación en ejemplos Given / When / Then ejecutables. |
| [Análisis de impacto](M03-del-requisito-a-la-pr/03-lab-analisis-de-impacto.md) | Contrasta los archivos y tablas candidatos con `grep`, el esquema y datos existentes; no confíes solo en una lista propuesta. |
| [Plan antes de ejecutar](M03-del-requisito-a-la-pr/04-lab-plan-antes-de-ejecutar.md) | Revisa alcance, orden y efectos secundarios del plan antes de dejar que el agente modifique archivos. |
| [Cambio en varios archivos](M03-del-requisito-a-la-pr/05-lab-cambio-en-varios-ficheros.md) | Haz un diff por fichero y acepta solo cambios relacionados con el criterio; vigila migraciones, API y pantallas. |
| [Commit y pull request](M03-del-requisito-a-la-pr/06-lab-commit-y-pull-request.md) | Corrige el mensaje contra el diff real: debe describir lo incluido, excluir afirmaciones falsas y contener motivación suficiente. |
| [Revisar un diff](M03-del-requisito-a-la-pr/07-lab-revisar-un-diff.md) | Copilot puede encontrar defectos, pero no demuestra una revisión completa; usa datos reales y pruebas de integración. |
| [Trazabilidad](M03-del-requisito-a-la-pr/08-lab-trazabilidad.md) | Construye una matriz criterio → código → test y marca los huecos que todavía no están cubiertos. |

**Lo que debes recordar:** la responsabilidad humana sigue en las decisiones; Copilot propone y acelera.

---

## M04 - Calidad, pruebas y documentación

| Laboratorio | Tip principal |
|---|---|
| [La red de tests](M04-calidad-pruebas-y-documentacion/00-la-red-de-tests.md) | Un test útil demuestra un comportamiento conocido y falla cuando el comportamiento cambia; valida que puede atraparlo rompiendo el código a propósito. |
| [Tests de la comisión](M04-calidad-pruebas-y-documentacion/01-lab-tests-de-la-comision.md) | Calcula los valores esperados desde la regla de negocio y no a partir de `calcOrderAmounts`. |
| [Datos de prueba](M04-calidad-pruebas-y-documentacion/02-lab-datos-de-prueba.md) | Usa escenarios reales y extremos, valida cantidades con `psql` y confirma las respuestas con la API. |
| [Caso límite del redondeo](M04-calidad-pruebas-y-documentacion/03-lab-caso-limite-redondeo.md) | Reproduce primero el fallo con valores reales y añade pruebas para el caso y su familia de casos límite. |
| [Debugging de correo duplicado](M04-calidad-pruebas-y-documentacion/04-lab-debugging-correo-duplicado.md) | Registra la traza, los logs y el estado antes de pedir una hipótesis; verifica la causa y no solo el síntoma. |
| [Refactor con red](M04-calidad-pruebas-y-documentacion/05-lab-refactor-con-red.md) | Crea tests de caracterización antes del refactor y úsalo como único juez del comportamiento anterior. |
| [Regresión con bisect](M04-calidad-pruebas-y-documentacion/06-lab-regresion-con-bisect.md) | Usa `git bisect` para localizar el primer commit problemático y pide una explicación después de tener el commit de evidencia. |
| [Inyección SQL](M04-calidad-pruebas-y-documentacion/07-lab-inyeccion-sql.md) | Reproduce la vulnerabilidad solo en local, corrígela con SQL parametrizado y prueba la familia completa de entradas relacionadas. |
| [README y OpenAPI](M04-calidad-pruebas-y-documentacion/08-lab-readme-y-openapi.md) | Contrasta documentación y OpenAPI con una compra real y con el servidor; no confíes en nombres inferidos. |
| [Notas de versión](M04-calidad-pruebas-y-documentacion/09-lab-notas-de-version.md) | Genera notas desde el historial real y elimina detalles que no estén presentes en los commits o el código. |
| [Workflow de tests](M04-calidad-pruebas-y-documentacion/10-lab-workflow-de-tests.md) | Verifica el workflow fallando y pasando en una pull request; una suite verde local no demuestra que CI esté bien configurada. |

**Lo que debes recordar:** un test verde solo aprueba lo que comprueba; busca siempre una fuente externa.

---

## M05 - MCP, agentes y gobierno

| Laboratorio | Tip principal |
|---|---|
| [Copilot más allá del editor](M05-copilot-intermedio/00-copilot-mas-alla-del-editor.md) | Revisa qué MCP publica una herramienta y qué datos o acciones puede alcanzar esa herramienta. |
| [MCP sobre la base de datos](M05-copilot-intermedio/01-lab-mcp-base-de-datos.md) | Prefiere herramientas de solo lectura con nombres de negocio y parámetros validados; contrasta resultados con `psql`. |
| [MCP de GitHub](M05-copilot-intermedio/02-lab-mcp-github.md) | Confirma qué operaciones leen y cuáles crean o modifican issues; autoriza antes de ejecutar acciones con efectos externos. |
| [Agente personalizado](M05-copilot-intermedio/03-lab-agente-personalizado.md) | Dale al agente un rol, instrucciones y herramientas mínimas; si solo debe revisar, no le concedas edición ni ejecución innecesarias. |
| [Elegir modelo](M05-copilot-intermedio/04-lab-elegir-modelo.md) | Compara calidad comprobada y coste de peticiones premium; usa el modelo incluido primero cuando ya resuelve la tarea. |
| [Coding agent](M05-copilot-intermedio/05-demo-coding-agent.md) | Trata el resultado como trabajo de un compañero: revisa la PR, ejecuta checks y respeta las políticas de la organización. |
| [Flujo del equipo](M05-copilot-intermedio/06-lab-flujo-del-equipo.md) | Versiona instrucciones, prompts, agentes y reglas en el repositorio; gobierna con permisos y revisión, no solo con indicaciones informales. |

**Lo que debes recordar:** cuanto más alcance tenga Copilot, más pequeños deben ser sus permisos y mayor debe ser la revisión.
