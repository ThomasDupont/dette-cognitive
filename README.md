# Le code fonctionne. Mais pourquoi existe-t-il ?

Deck Slidev pour un talk DevFest de Thomas Dupont sur les agents de codage, la dette d’intention et la dette cognitive.

## Hypothèse de cette V1

Le deck est calibré pour **25 minutes hors questions**, avec 17 slides et des révélations au clic. Les exemples sont fictifs, emploient TypeScript et ne représentent aucun système ou employeur réel.

## Lancer

Prérequis : Node.js 20.19 ou plus récent et npm.

```bash
npm install
npm run dev
```

Ouvrir l’URL affichée (habituellement http://localhost:3030). Navigation : <kbd>→</kbd> ou <kbd>Espace</kbd> pour avancer les révélations et les slides ; <kbd>←</kbd> pour revenir. Le mode présentateur est accessible depuis les contrôles de Slidev ou via l’URL /presenter/ du serveur lancé.

### Réparer un cache Vite corrompu

Si Firefox signale `NS_ERROR_CORRUPTED_CONTENT` sur une URL commençant par `/node_modules/.vite/deps/`, arrêter le serveur, puis lancer :

```bash
npm run dev:refresh
```

Cette commande régénère les dépendances pré-optimisées de Vite. Faire ensuite un rechargement forcé de la page (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> sous Firefox).

## Vérifier et construire

```bash
npm test
npm run build
```

Les tests ciblés vérifient l’équivalence `includes`/`Set` pour des identifiants primitifs, les collections vides, les correspondances présentes/absentes, puis les décisions fictives `blocked`, `allowed` et `undetermined`. Ils ne prouvent pas que le contrat métier est le bon : c’est le sujet du talk.

## Export PDF (facultatif)

```bash
npm run export -- --with-clicks
```

L’export requiert un navigateur Playwright compatible (installer `playwright-chromium` si Slidev le demande). Le PDF est destiné à la relecture ; les étapes Magic Move et les révélations au clic se consultent dans le deck web. Vérifier les pages exportées : selon le moteur d’export, les états de clic peuvent être rendus comme des pages distinctes ou être aplatis.

## Structure

- `slides.md` — point d’entrée, configuration globale et ordre des imports.
- `pages/01-title.md` à `pages/17-conclusion.md` — une slide par fichier, avec son layout, son contenu et ses notes orateur.
- `styles/index.css` — thème sombre local, sans police, image ni asset distant.
- `examples/policy.mjs` — modèle exécutable et fixtures fictives utilisés par les tests.
- `tests/policy.test.mjs` — vérifications ciblées du comportement illustré.

## Choix éditoriaux encore faciles à modifier

- Le calibrage de 25 minutes et le niveau de détail des notes.
- Le scénario fictif de restrictions de produits et le vocabulaire métier.
- La variante « décision ciblée » : elle est présentée comme une option conditionnelle, pas comme une refonte imposée.

Les versions directes sont épinglées dans `package.json` et leur résolution est conservée dans `package-lock.json`.
