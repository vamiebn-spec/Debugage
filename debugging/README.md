# Dossier de débogage

Le dossier `src/` contient la version corrigée et exécutable. Les trois extraits ci-dessous reproduisent les bogues à diagnostiquer. Pour refaire l'expérience, remplacez temporairement le code corrigé par les extraits fautifs, observez React Developer Tools, puis rétablissez la version corrigée.

## Bug 1 — propriété mal nommée

**Code fautif (dans App.jsx)**
```jsx
<CounterPanel total={count} onIncrement={() => setCount(count + 1)} />
```
**Composant enfant (CounterPanel.jsx)**
```jsx
function CounterPanel({ count, onIncrement }) {
  return <div>{count}</div>;
}
```
**Observation DevTools :** sélectionner `CounterPanel`. Dans Props, `total` vaut `0`, mais `count` est `undefined` (ou absent). Le composant attend une prop appelée `count`, alors que le parent transmet `total`.

**Correction :** transmettre `count={count}`. Le compteur affiche alors la valeur du state parent.

## Bug 2 — mutation directe du state

**Code fautif (dans App.jsx)**
```jsx
function addTask() {
  tasks.push(`Nouvelle tâche ${tasks.length + 1}`);
  setTasks(tasks);
}
```
**Observation DevTools :** sélectionner `App`, puis observer le state `tasks`. Après le clic, le tableau peut contenir l'élément ajouté, mais la référence du tableau reste identique ; React peut donc ignorer la mise à jour et l'interface ne se rafraîchit pas.

**Correction :** créer un nouveau tableau :
```jsx
setTasks((current) => [...current, `Nouvelle tâche ${current.length + 1}`]);
```
La référence change et React déclenche le rendu.

## Bug 3 — dépendance manquante dans useEffect

**Code fautif (dans GreetingPanel.jsx)**
```jsx
useEffect(() => {
  setGreeting(`Bonjour ${name} !`);
}, []);
```
**Observation DevTools :** après modification du champ Nom, la prop `name` change, mais le state local `greeting` conserve l'ancien nom. L'effet ne s'exécute qu'au montage car le tableau de dépendances est vide.

**Correction :**
```jsx
useEffect(() => {
  setGreeting(`Bonjour ${name} !`);
}, [name]);
```
L'effet se relance chaque fois que `name` change.

## Vérification finale

Dans la version corrigée :
1. « Ajouter 1 » fait augmenter le compteur.
2. « Ajouter une tâche » ajoute immédiatement une ligne.
3. Modifier le nom actualise le message de bienvenue.

La version finale se trouve dans `src/`. Lancez `npm run build` pour vérifier la compilation.
