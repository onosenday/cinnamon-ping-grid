# cinnamon-ping-grid

Entorno: **personal**, publicado como software libre (GPL-3.0) en GitHub (`onosenday/cinnamon-ping-grid`) y en Cinnamon Spices. Desklet de Cinnamon (GJS) que muestra una lista de sitios y si están en línea.

- Sin puerto: ping ICMP con el `ping` del sistema vía `Gio.Subprocess`. Con puerto, o URL http/https (puerto de la URL o 80/443): conexión TCP con `Gio.SocketClient`.
- Todo asíncrono (también la carga de traducciones: los revisores de Spices rechazan E/S síncrona), máximo 8 comprobaciones a la vez; primera ronda aplazada (`startup-delay`). Intervalo en minutos (5 por defecto).
- Disposición: vertical, horizontal o rejilla de N columnas (las filas salen del número de sitios). Clic en el desklet: comprobar ahora.
- Textos en inglés con `_()`; traducciones en `po/` (es, fr, it, de, pt). El idioma del desklet se puede fijar en su configuración: se lee el `.po` con un lector propio y cada instancia tiene su catálogo. La ventana de configuración siempre va en el idioma del sistema.

## Estructura

`ping-grid@onosenday/` sigue el formato de `linuxmint/cinnamon-spices-desklets` y se copia tal cual al PR: `info.json`, `README.md` y `screenshot.png` en la raíz; lo que carga Cinnamon en `files/ping-grid@onosenday/`.

## Desarrollo

```bash
./install.sh              # enlaza el desklet en ~/.local/share/cinnamon/desklets y compila las traducciones
./install.sh --uninstall  # quita solo el enlace
./tests/run.sh            # lógica (cjs), traducciones (msgfmt) y JSON
gdbus call --session --dest org.Cinnamon --object-path /org/Cinnamon --method org.Cinnamon.ReloadXlet ping-grid@onosenday DESKLET
```

- La recarga por DBus aplica también `stylesheet.css`; quitar y volver a añadir el desklet no.
- Errores de JS: `~/.xsession-errors`. Configuración de cada instancia: `~/.config/cinnamon/spices/ping-grid@onosenday/<id>.json`.
- Antes de publicar, desde un clon de `cinnamon-spices-desklets`: `./cinnamon-spices-makepot ping-grid@onosenday` (regenera el `.pot`; las traducciones se actualizan con `msgmerge`) y `./validate-spice ping-grid@onosenday`. Ambos necesitan `polib` y `pillow`.
- Los `.mo` no se versionan: Spices los compila al instalar.

## Publicación

- Repo de desarrollo: https://github.com/onosenday/cinnamon-ping-grid (remoto `origin` con el alias SSH `github-onosenday`).
- Spices: PR https://github.com/linuxmint/cinnamon-spices-desklets/pull/1994 desde la rama `ping-grid-new` del fork `onosenday/cinnamon-spices-desklets`.
- Para una versión nueva: subir `version` en `metadata.json`, clonar el fork (`git clone --filter=blob:none --sparse`), crear una rama desde `master` de upstream, copiar la carpeta `ping-grid@onosenday/`, pasar `validate-spice` y abrir un PR titulado `ping-grid@onosenday: <cambio>`.
- En los PR de quien contribuye por primera vez, los workflows esperan a que un mantenedor los apruebe (`action_required`). El `startup_failure` de `pull_request_target` sale en todos los PR del repo y no depende de nosotros.

Nivel de tests: B
