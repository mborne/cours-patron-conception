# Construction de la présentation

Les présentations (`src/slides/*.md`) sont rendues avec [Marp](https://marp.app/) et le thème `geodata-paris` (charte Géodata Paris) de [mborne/marp-themes](https://github.com/mborne/marp-themes) (voir ses [classes de mise en page](https://github.com/mborne/marp-themes/blob/v0.2.0/themes/geodata-paris/README.md#mises-en-page)).

* `node_modules/@mborne/marp-themes/dist/geodata-paris.css` : thème installé par `npm install` (dépendance figée sur un tag dans `package.json`)
* `theme/cours.css` : extension du thème pour les besoins du cours (colonnes « à éviter / à privilégier », images centrées, classe `dense`)
* `marp.config.js` : configuration Marp (réécriture des liens `*.md` en `*.html`)
* couverture : lien « Version en ligne » visible uniquement à l'impression, pour un export PDF depuis le navigateur (classe `impression` de `theme/cours.css`)
* `src/slides/redirections/*.html` : pages de redirection copiées à la racine de `public/` (ex : `refactoring.html` vers la fiche [mborne.github.io - Le refactoring](https://mborne.github.io/architecture/refactoring/))

## Génération de la présentation

```bash
cd cours-patron-conception
npm install
npm run build
# test en local avec http://127.0.0.1:3000
npm run start
```

## Aperçu des diapositives en PNG

```bash
# génère preview/*.png (nécessite Chrome/Chromium, voir CHROME_PATH)
npm run preview
```

## Édition avec VS Code

Avec l'extension [Marp for VS Code](https://marketplace.visualstudio.com/items?itemName=marp-team.marp-vscode), lancer `npm install` une fois pour disposer du thème `geodata-paris` (thèmes déclarés dans `.vscode/settings.json`).

## Contrôles des liens

```bash
npm test
```
