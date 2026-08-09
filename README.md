# Atlas práctico del poder — Web editorial v3

Web estática en español preparada para **GitHub + Netlify**. La edición v3 amplía el estudio de *Rules for Radicals* para convertirlo en una referencia práctica e intelectual sobre poder social, político y corporativo.

La pregunta central ya no es sólo «¿cómo presionar a un actor más poderoso?», sino:

> **¿Cómo leer una estructura de poder, construir capacidad, negociar desde mejores alternativas y transformar una victoria puntual en una posición sostenible?**

## Cinco lentes estratégicas

La web superpone, sin confundirlas, cinco tradiciones:

1. **Maquiavelo** — contingencia, virtù, fortuna, reputación, alianzas e instituciones.
2. **Baltasar Gracián** — prudencia, oportunidad, autocontrol, reputación, reserva y margen de maniobra.
3. **Teoría de juegos** — incentivos, alternativas, señales, compromisos creíbles, repetición, coordinación y escalada.
4. **Saul Alinsky** — organización, asimetría, selección del terreno, presión y negociación.
5. **Organizing contemporáneo** — relaciones, liderazgo distribuido, estructura, medición, aprendizaje e institucionalización.

## Novedades v3

- Nuevo **mapa visual de cinco lentes**.
- Nueva **anatomía multidimensional del poder**: recursos, agenda, dependencia/información, legitimidad y reglas.
- Sección específica de **teoría de juegos aplicada al poder**.
- Matriz práctica para **activismo, política y poder corporativo**.
- **Diagnóstico interactivo** de cuellos de botella estratégicos.
- Ciclo operativo: observar → mapear → organizar → elegir terreno → señalizar → negociar → fijar → aprender.
- Ocho preguntas de campo para analizar una situación antes de actuar.
- Bibliografía ampliada con Maquiavelo, Gracián, Schelling, Axelrod, Lukes, Crozier/Friedberg, Pfeffer y Ostrom.
- Cuatro nuevos diagramas SVG propios en `assets/diagrams/`.
- Diseño visual ampliado y reglas de impresión.
- Se conserva el análisis crítico y la galería completa de los dos dossiers aportados.

## Estructura

```text
.
├── index.html
├── styles.css
├── script.js
├── 404.html
├── favicon.svg
├── netlify.toml
├── robots.txt
├── README.md
├── CONTENT_NOTES.md
├── FUENTES_Y_VERIFICACION.md
├── POWER_PLAYBOOK.md
├── CHANGELOG_V3.md
└── assets/
    ├── The_Alinsky_Protocol.pdf
    ├── Power_Building_Blueprint.pdf
    ├── images/          # 14 páginas del primer dossier
    ├── blueprint/       # 12 páginas del nuevo dossier
    └── diagrams/        # gráficos conceptuales v3
```

No utiliza Node, npm, frameworks ni proceso de compilación.

## Probar localmente

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Abrir:

```text
http://127.0.0.1:8080
```

## Publicación GitHub + Netlify

El repositorio previsto es:

```text
https://github.com/ansonTGN/rules-for-radicals
```

Una vez verificada la web local:

```bash
git status
git add .
git commit -m "Amplía la web con Maquiavelo, Gracián, teoría de juegos y manual práctico"
git push origin main
```

En Netlify:

- Production branch: `main`
- Base directory: vacío
- Build command: vacío
- Publish directory: `.`

`netlify.toml` ya contiene la configuración necesaria.

## Criterio editorial

La web distingue cuatro niveles:

- **FUENTE PRIMARIA** — material atribuible directamente a la obra estudiada.
- **INVESTIGACIÓN** — literatura académica o institucional posterior.
- **INTERPRETACIÓN** — síntesis o lectura argumentada.
- **CORRECCIÓN** — formulación del material aportado que requiere precisión factual.

Los nuevos diagramas y fórmulas de v3 son **modelos editoriales de síntesis**, no teorías originales atribuidas a Maquiavelo, Gracián, Alinsky ni a un autor de teoría de juegos concreto.
