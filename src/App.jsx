import { useState } from "react";
import Counter from "./counter";
import Buttons from "./button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Tasbeh</h1>

      <Counter count={count} />
      <Buttons count={count} setCount={setCount} />
    </div>
  );
}

export default App;
