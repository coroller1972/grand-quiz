# Le Grand Quiz

Un jeu de quiz QCM en français, construit avec React, TypeScript et Vite. Chaque partie propose 20 questions de français, mathématiques, physique, culture générale, suites logiques et logique de type test de QI.

## Fonctionnalités

- Trois difficultés : **Facile** (collège), **Moyen** (bac) et **Difficile** (expert).
- Banque de 180 questions, soit 60 questions par niveau.
- Tirage aléatoire et équilibré de 20 questions : 3 ou 4 questions dans chacune des 6 catégories.
- Résultat global et détail des performances par catégorie.
- Correction complète avec la réponse choisie, la bonne réponse et une explication.
- Interface responsive, utilisable au clavier et adaptée aux préférences de réduction des animations.
- Fonctionnement entièrement local, sans compte, backend ni appel réseau.

## Technologies

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Vitest](https://vitest.dev/) et Testing Library
- [Lucide React](https://lucide.dev/)
- ESLint

## Prérequis

- Node.js 20 ou supérieur
- npm

## Installation

```bash
git clone <URL_DU_DEPOT>
cd grand-quiz
npm install
```

## Lancer le projet

```bash
npm run dev
```

Vite affiche ensuite l’adresse locale à ouvrir dans le navigateur, généralement `http://localhost:5173`.

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement avec rechargement automatique. |
| `npm run build` | Vérifie TypeScript et génère la version de production dans `dist/`. |
| `npm test` | Exécute tous les tests une fois. |
| `npm run test:watch` | Relance les tests automatiquement pendant le développement. |
| `npm run lint` | Analyse le code avec ESLint. |

## Structure du projet

```text
src/
├── components/       # Écrans et composants de l’interface
├── data/             # Questions faciles, moyennes et difficiles
├── lib/              # Tirage aléatoire et calcul des scores
├── test/             # Configuration des tests
├── App.tsx            # État et parcours principal du jeu
├── styles.css         # Design responsive et animations
└── types.ts           # Types partagés
```

## Ajouter une question

Les questions sont réparties par difficulté dans `src/data/`. Chaque question respecte cette structure :

```ts
{
  id: 'identifiant-unique',
  category: 'culture-generale',
  prompt: 'Texte de la question',
  choices: ['Réponse A', 'Réponse B', 'Réponse C', 'Réponse D'],
  correctIndex: 0,
  explanation: 'Explication affichée dans la correction.',
}
```

`correctIndex` correspond à la position de la bonne réponse, de `0` à `3`. Pour conserver un tirage équilibré, chaque difficulté doit disposer d’au moins quatre questions par catégorie.

## Vérifier avant de publier

```bash
npm run lint
npm test
npm run build
```

## Licence

Aucune licence n’est définie pour le moment. Ajoutez un fichier `LICENSE` avant de rendre explicites les droits de réutilisation du projet.
