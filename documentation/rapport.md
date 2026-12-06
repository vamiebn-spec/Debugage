# Rapport — Débogage d'une application React avec React Developer Tools

## Objectif
Diagnostiquer trois bogues liés aux props, au state et à `useEffect`, puis vérifier le fonctionnement de la version corrigée.

## Outils
- React et Vite
- Extension de navigateur React Developer Tools (onglet **Components**)
- Assistant IA (pour expliquer le bogue de dépendance)

## Journal des trois bogues

| Bogues | Observation à rechercher dans Components | Cause | Correction appliquée |
|---|---|---|---|
| Prop incorrecte | Dans `CounterPanel`, `total` est fourni alors que le composant lit `count` ; `count` est `undefined`. | Nom de prop différent entre parent et enfant. | Le parent transmet `count={count}`. |
| Mutation du state | Dans `App`, le tableau `tasks` est modifié sur place ; l'interface ne reflète pas correctement l'ajout. | `push()` conserve la même référence du tableau. | `setTasks(current => [...current, nouvelleTache])`. |
| Dépendance manquante | Dans `GreetingPanel`, `props.name` change mais `state.greeting` garde l'ancien nom. | `useEffect` utilise `[]` et ne réagit donc pas aux changements de `name`. | Ajouter `[name]` aux dépendances. |

> Important : les observations ci-dessus décrivent les valeurs attendues lorsque les versions fautives sont exécutées. React DevTools n'est pas automatisable depuis ce dossier : ouvrez l'application dans votre navigateur pour réaliser et capturer vos propres observations.

## Étape d'assistance par IA

**Message envoyé à l'assistant IA :**

> Dans mon composant React, le champ `name` change bien lorsque je modifie l'input, mais le message `greeting` conserve l'ancien nom. Voici le code :
>
> ```jsx
> const [greeting, setGreeting] = useState("");
> useEffect(() => {
>   setGreeting(`Bonjour ${name} !`);
> }, []);
> ```
>
> Pourquoi le message ne se met-il pas à jour et comment corriger ce problème ?

**Réponse de l'assistant IA :**

> Le tableau de dépendances est vide (`[]`). Cela signifie que React exécute cet effet uniquement après le montage du composant. Lorsque la prop `name` change, l'effet ne se relance pas : `greeting` conserve donc l'ancien texte. Ajoute `name` au tableau de dépendances : `useEffect(() => { setGreeting(\`Bonjour ${name} !\`); }, [name]);`.

**Comparaison (2–3 phrases) :**

L'explication de l'IA correspond au diagnostic que l'on peut confirmer dans React DevTools : la prop `name` change alors que le state `greeting` reste ancien. DevTools permet de constater le décalage entre la prop et le state ; l'IA explique la cause dans le tableau de dépendances et propose la correction.

## Vérification après correction

- [x] Le parent transmet la bonne prop `count`.
- [x] L'ajout d'une tâche crée un nouveau tableau avec le setter.
- [x] L'effet dépend de `name`.
- [x] Les trois interactions sont disponibles dans la version finale.

## Captures d'écran à joindre

Pour fournir une preuve authentique de l'utilisation des outils, ajoutez dans ce dossier vos captures d'écran après exécution :
1. `captures/01-react-devtools-components.png` — arborescence et props de `CounterPanel`.
2. `captures/02-state-tasks.png` — state `tasks` avant/après ajout.
3. `captures/03-effect-name.png` — prop `name` et state `greeting` après modification.
4. `captures/04-echange-ia.png` — capture réelle de votre message à l'assistant IA et de sa réponse.

Les captures ne sont pas préfabriquées : elles doivent montrer votre navigateur et votre session réels.
