export default function TaskPanel({ tasks, onAdd }) {
  return (
    <article className="panel">
      <span className="number">02</span>
      <h2>Liste de tâches</h2>
      <p className="muted">Chaque ajout crée un nouveau tableau et met à jour le state.</p>
      <ul>{tasks.map((task, index) => <li key={`${task}-${index}`}>{task}</li>)}</ul>
      <button onClick={onAdd}>Ajouter une tâche</button>
      <p className="hint">Dans DevTools : App → props/state n’existe pas ici ; inspectez le state de App.</p>
    </article>
  );
}