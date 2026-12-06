import { useState } from "react";
import CounterPanel from "./components/CounterPanel.jsx";
import TaskPanel from "./components/TaskPanel.jsx";
import GreetingPanel from "./components/GreetingPanel.jsx";

export default function App() {
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState(["Réviser React", "Tester les composants"]);
  const [name, setName] = useState("Aminata");

  return (
    <main className="page">
      <header>
        <span className="eyebrow">ATELIER DE DÉBOGAGE</span>
        <h1>React Developer Tools</h1>
        <p>Une petite application pour comprendre les props, le state et les effets React.</p>
      </header>

      <section className="grid">
        <CounterPanel count={count} onIncrement={() => setCount((value) => value + 1)} />
        <TaskPanel tasks={tasks} onAdd={() => setTasks((current) => [...current, `Nouvelle tâche ${current.length + 1}`])} />
        <GreetingPanel name={name} onNameChange={setName} />
      </section>
      <footer>Version corrigée · Explorez les composants avec l’onglet Components de React DevTools.</footer>
    </main>
  );
}