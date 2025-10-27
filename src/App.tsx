import { useEffect, useState } from "react";
import First from "./components/First";
import Second from "./components/Second";
import Third from "./components/Third";
import useRender from "./components/useRender";

function App() {
  const [renders, setRenders] = useState(0);
  const { render, counter } = useRender();

  useEffect(() => {
    setRenders((prevRenders) => prevRenders + 1);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: "1rem",
      }}
    >
      <div>
        <p>{render("App", renders)}</p>
      </div>
      <First counter={counter} />
      <Second />
      <Third />
    </div>
  );
}

export default App;
