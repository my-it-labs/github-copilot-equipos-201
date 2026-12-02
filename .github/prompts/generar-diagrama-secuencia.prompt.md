---
description: Genera un diagrama Mermaid de secuencia a partir del flujo real del código
agent: ask
argument-hint: objetivo=flujo a representar participantes=Sistema1,Sistema2 archivos=carpeta/o/ficheros
---

Genera un diagrama Mermaid `sequenceDiagram` del siguiente flujo:

- Objetivo: ${input:objetivo:Describe el flujo y dónde empieza y termina}
- Participantes: ${input:participantes:Enumera los participantes en orden}
- Archivos a revisar: ${input:archivos:Indica los archivos relevantes o una carpeta}

Instrucciones:
1. Inspecciona el código fuente y sigue el flujo de extremo a extremo, incluyendo las llamadas entre funciones y los componentes externos.
2. Usa únicamente comportamientos confirmados por el código. Incluye las ramas de error relevantes y sus efectos en datos o estados.
3. En cada mensaje del diagrama, indica la función responsable y el archivo con sus líneas. Escribe las referencias como `archivo.ts lineas 10 a 20`, sin dos puntos dentro de las etiquetas Mermaid.
4. Indica los estados de las entidades antes y después de cada transición. Si un estado viene de un valor por defecto de base de datos, cita el esquema o migración que lo define.
5. Usa sintaxis estándar de Mermaid: bloque cercado con `mermaid`, `sequenceDiagram`, participantes declarados antes de los mensajes, y bloques `alt` / `else` / `end` para ramas.
6. No pongas HTML, Markdown ni saltos de línea dentro de las etiquetas de mensajes. Mantén las etiquetas concisas y evita `:` dentro del texto de los mensajes para que la vista previa sea compatible.

Entrega el diagrama dentro de un bloque Mermaid y, debajo, añade solo aclaraciones necesarias sobre supuestos o comportamientos que no aparecen en el código. No edites archivos salvo que el usuario pida explícitamente guardar el resultado.
