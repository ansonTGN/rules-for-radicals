# Aplicar la actualización v3 al repositorio local

Proyecto local objetivo:

```text
/mnt/linux-disco/RUST_02_2024/WEB-rules-for-radicals
```

1. Descomprimir este paquete en un temporal.
2. Copiar su contenido sobre el repositorio local con `rsync -av`.
3. No borrar `.git/` ni los activos existentes (`assets/images`, `assets/blueprint`, PDFs).
4. Validar JavaScript y referencias locales.
5. Probar la web con `python3 -m http.server 8080 --bind 127.0.0.1`.
6. Revisar `git diff` antes de hacer commit.

Ejemplo:

```bash
rm -rf /tmp/rules-v3
mkdir -p /tmp/rules-v3
unzip ~/Descargas/alinsky-power-web-v3-update.zip -d /tmp/rules-v3

rsync -av \
  /tmp/rules-v3/alinsky-power-web-v3-update/ \
  /mnt/linux-disco/RUST_02_2024/WEB-rules-for-radicals/

cd /mnt/linux-disco/RUST_02_2024/WEB-rules-for-radicals
node --check script.js
git status --short
git diff --stat
git diff -- index.html | less
```

Cuando la prueba local sea satisfactoria:

```bash
git add .
git commit -m "Amplía la web con Maquiavelo, Gracián, teoría de juegos y manual práctico"
git push origin main
```
