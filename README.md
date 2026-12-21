# cinnamon-ping-grid

Ping Grid, a Cinnamon desklet that shows whether a list of sites is online (ICMP ping or TCP port), as a vertical list, a horizontal row or a grid.

User documentation: [ping-grid@onosenday/README.md](ping-grid@onosenday/README.md).

## Repository layout

The `ping-grid@onosenday/` folder follows the layout of [cinnamon-spices-desklets](https://github.com/linuxmint/cinnamon-spices-desklets), so it can be copied there as is:

```
ping-grid@onosenday/
  info.json, README.md, screenshot.png
  files/ping-grid@onosenday/   ← what Cinnamon loads
    desklet.js, metadata.json, settings-schema.json, stylesheet.css, icon.png
    po/                        ← .pot template and translations
```

## Development

```bash
./install.sh              # symlinks the desklet into ~/.local/share/cinnamon/desklets and compiles translations
./install.sh --uninstall  # removes the symlink only
```

- Changes to `desklet.js`: remove the desklet and add it again. Changes to `stylesheet.css`: restart Cinnamon (Alt+F2, `r`).
- JS errors go to `~/.xsession-errors`.
- Translation template: `cinnamon-spices-makepot ping-grid@onosenday` from the cinnamon-spices-desklets repository.

## License

GPL-3.0-or-later. See [LICENSE](LICENSE).
