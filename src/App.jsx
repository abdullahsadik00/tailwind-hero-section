import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Hero1 from "./component/Hero1";
import Keyboard from "./component/Keyboard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="item-center flex h-full flex-col bg-neutral-900">
      <Hero1 />
      <div className="mb-20">
        <Keyboard />
      </div>
    </div>
  );
}

export default App;
