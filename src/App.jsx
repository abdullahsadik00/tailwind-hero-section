import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Hero1 from "./component/Hero1";
import Keyboard from "./component/Keyboard";
import Card from "./component/Card";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="item-center flex h-full flex-col bg-neutral-900 [--pattern-fg:var(--color-neutral-800)]/5 selection:bg-neutral-700 selection:text-neutral-300">
      <Hero1 />
      <div className="mb-20">
        <Keyboard />
      </div>
      <div className="bg-background text-foreground h-screen">
        <Card/>
      </div>
    </div>
  );
}

export default App;
