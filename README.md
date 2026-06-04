# New Note Button

New Note Button adds a file-shaped ribbon button to Obsidian. Selecting it creates a blank Markdown note in a configured folder and opens the new note in the current pane.

## Usage

1. Enable **New Note Button** in **Settings → Community plugins**.
2. Open the plugin settings.
3. Set **Target folder** to a vault-relative folder path, or leave it empty to create notes in the vault root.
4. Select the ribbon button or run **Create ribbon note** from the command palette.

The plugin creates `Untitled.md`, or the next available `Untitled N.md`, without overwriting existing files. It does not rename the note automatically.

## Development

```bash
npm install
npm run lint
npm run build
```

The production build writes `main.js` at the plugin root. This generated file is ignored by Git and should be attached to releases with `manifest.json`.
