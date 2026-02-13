import { useState } from "react";
import { Counter } from "./counter/Counter";
import Button from "@mui/material/Button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Counter count={count} setCount={setCount} />
      <Button variant="contained" color="primary">
        Hello world
      </Button>
    </>
  );
}
export default App;
