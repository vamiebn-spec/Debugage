export default function CounterPanel({ count, onIncrement }) {
  return (
    <article className="panel">
      <span className="number">01</span>
      <h2>Compteur</h2>
      <p className="muted">La valeur est transmise du parent vers l’enfant avec une prop.</p>
      <div className="counter">{count}</div>
      <button onClick={onIncrement}>Ajouter 1</button>
      <p className="hint">Dans DevTools : CounterPanel → props → count.</p>
    </article>
  );
}