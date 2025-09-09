import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Hero1 from "./component/Hero1";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex h-screen justify-center bg-neutral-900">
      <Hero1 />
    </div>
  );
}

export default App;
