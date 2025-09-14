import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Hero1 from "./component/Hero1";
import Keyboard from "./component/Keyboard";
import Card from "./component/Card";
import Grid_Component from "./component/Grid_Component";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="item-center flex h-full overflow-hidden flex-col bg-neutral-900 [--pattern-fg:var(--color-neutral-800)]/5 selection:bg-neutral-700 selection:text-neutral-300">
      <Hero1 />
      <div className="mb-20">
        <Keyboard />
      </div>
      <div className="bg-background text-foreground h-screen">
        <Card/>
      </div>
      <Grid_Component />
    </div>
  );
}

export default App;
