# Atelier React Developer Tools — version corrigée

Application React/Vite en français conçue pour un exercice de débogage de trois problèmes : mauvaise prop, mutation directe du state et dépendance manquante dans `useEffect`.

## Installation

Prérequis : Node.js et npm.

```bash
npm install
npm run dev
```

Ouvrez l'adresse locale affichée par Vite (généralement `http://localhost:5173`).

## React Developer Tools

1. Installez **React Developer Tools** depuis le magasin d'extensions de votre navigateur.
2. Rechargez l'application.
3. Ouvrez les outils de développement du navigateur (`F12`).
4. Choisissez l'onglet **Components**.
5. Explorez `App`, `CounterPanel`, `TaskPanel` et `GreetingPanel`.
6. Sélectionnez un composant pour inspecter ses props et son state.

## Contenu

- `src/` : application finale corrigée.
- `debugging/README.md` : code fautif, observations DevTools et corrections détaillées.
- `documentation/rapport.md` : rapport de débogage, interaction IA et liste des captures à réaliser.

## Vérification de production

```bash
npm run build
```

Le projet est livré avec le code corrigé. Les extraits fautifs sont documentés séparément pour permettre de refaire l'exercice sans laisser volontairement des bugs dans la version finale.
