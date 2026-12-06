import { useEffect, useState } from "react";

export default function GreetingPanel({ name, onNameChange }) {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    setGreeting(`Bonjour ${name} !`);
  }, [name]);

  return (
    <article className="panel">
      <span className="number">03</span>
      <h2>Message personnalisé</h2>
      <p className="muted">useEffect recalcule le message lorsque le nom change.</p>
      <p className="greeting">{greeting}</p>
      <label htmlFor="name">Modifier le nom</label>
      <input id="name" value={name} onChange={(event) => onNameChange(event.target.value)} />
      <p className="hint">Dans DevTools : GreetingPanel → props.name et state.greeting.</p>
    </article>
  );
}