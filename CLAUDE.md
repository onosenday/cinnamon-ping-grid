# cinnamon-ping-grid

Entorno: **personal**. Desklet de Cinnamon (GJS) que muestra una lista de sitios y si están en línea. Uso personal.

- Sin puerto: ping ICMP con `/usr/bin/ping` vía `Gio.Subprocess`. Con puerto, o URL http/https (puerto de la URL o 80/443): conexión TCP con `Gio.SocketClient`.
- Todo asíncrono, máximo 8 comprobaciones a la vez; primera ronda aplazada (`startup-delay`) para no competir con el arranque del escritorio. Intervalo en minutos (5 por defecto).
- Disposición: vertical, horizontal o rejilla de N columnas (las filas salen del número de sitios). Clic en el desklet: comprobar ahora.

## Desarrollo

```bash
./install.sh              # enlaza ping-grid@onosenday en ~/.local/share/cinnamon/desklets
./install.sh --uninstall  # quita solo el enlace
```

- Los cambios de `desklet.js` se ven quitando y volviendo a añadir el desklet; los de `stylesheet.css` solo tras reiniciar Cinnamon (Alt+F2, `r`).
- Errores de JS: `~/.xsession-errors` (buscar `ping-grid` o `JS ERROR`).
- Configuración de cada instancia: `~/.config/cinnamon/spices/ping-grid@onosenday/<id>.json`.

Nivel de tests: C (verificación manual: sitio en línea, ICMP caído, TCP abierto/cerrado, host inexistente, las tres disposiciones).
