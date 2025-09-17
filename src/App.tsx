  import React from "react";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

const App: React.FC = () => {
  return (
    <div>
      <h1>Exemple React + TypeScript</h1>
      <Greeting name="Mouhamadou" />
      <Counter />
    </div>
  );
};

export default App;
