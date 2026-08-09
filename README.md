# Evolución y vigencia de *Rules for Radicals* — Web editorial v2

Web estática en español preparada para **GitHub + Netlify**. La edición amplía el ensayo anterior con el nuevo dossier `Power_Building_Blueprint.pdf` y reorganiza el argumento alrededor de una pregunta central:

> ¿Cómo evolucionó el problema de Alinsky —construir poder con pocos recursos— desde la táctica comunitaria de 1971 hasta los modelos contemporáneos de liderazgo, organización, redes y poder sostenible?

## Qué contiene esta versión

- Lectura profunda de *Rules for Radicals* más allá de las trece reglas.
- Siete mecanismos que permiten comprender el sistema táctico sin convertirlo en una lista de consignas.
- **Sección de control de calidad factual** para separar hechos, investigación, interpretación y correcciones.
- Evolución 1971 → 2026: IAF/Chambers, Marshall Ganz, Hahrie Han, Jane McAlevey, Bennett & Segerberg, Zeynep Tufekci, Han/McKenna/Oyakawa y desarrollos recientes sobre protesta.
- Diferencia entre **mobilizing** y **organizing**.
- Narrativa pública: *Story of Self / Story of Us / Story of Now*.
- Modelo híbrido: capa digital + relacional + organizativa.
- Modelo conceptual de **poder sostenible**: `(P × R × L × O × S × A × I) × E`.
- Matriz 1971 → 2026 revisada para evitar oposiciones históricas demasiado simples.
- Filtro de legitimidad democrática.
- Galería completa de los **dos dossiers visuales**:
  - `The_Alinsky_Protocol.pdf` — 14 páginas.
  - `Power_Building_Blueprint.pdf` — 12 páginas.
- Bibliografía razonada con enlaces a editoriales, universidades y publicaciones académicas.
- Tema claro/oscuro, progreso de lectura, animaciones discretas y diseño responsive.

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
└── assets/
    ├── The_Alinsky_Protocol.pdf
    ├── Power_Building_Blueprint.pdf
    ├── images/          # 14 páginas del primer dossier
    └── blueprint/       # 12 páginas del nuevo dossier
```

No utiliza Node, npm, frameworks ni proceso de compilación.

## Probar localmente

Desde la carpeta del proyecto:

```bash
python3 -m http.server 8080
```

Abrir:

```text
http://localhost:8080
```

## Crear el repositorio GitHub

```bash
git init
git add .
git commit -m "Publica edición v2: Alinsky, organizing y poder sostenible"
git branch -M main

gh repo create alinsky-poder-organizacion --public --source=. --remote=origin --push
```

Si el repositorio ya existe:

```bash
git remote add origin https://github.com/TU_USUARIO/alinsky-poder-organizacion.git
git push -u origin main
```

## Publicar en Netlify

1. En Netlify: **Add new site → Import an existing project**.
2. Seleccionar GitHub y el repositorio.
3. Netlify leerá `netlify.toml`.
4. **Build command:** ninguno.
5. **Publish directory:** `.`
6. Publicar.

Después, cada `git push` a la rama vinculada actualizará la web.

## Criterio editorial

Los dossiers son fuentes aportadas por el autor del proyecto y se muestran íntegramente como material visual. No se asume que cada afirmación contenida en ellos sea verdadera. La web utiliza cuatro etiquetas conceptuales:

- **FUENTE PRIMARIA** — afirmación rastreable a la obra estudiada.
- **INVESTIGACIÓN** — respaldada por literatura académica o institucional posterior.
- **INTERPRETACIÓN** — hipótesis o lectura que requiere argumentación adicional.
- **CORRECCIÓN** — formulación del dossier que necesita modificación factual o atribucional.

Los detalles del control de calidad están en `FUENTES_Y_VERIFICACION.md`.
