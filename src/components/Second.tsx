import { useEffect, useState } from "react";
import useRender from "./useRender";

function Second() {
  const [renders, setRenders] = useState(0);
  const { render } = useRender();

  useEffect(() => {
    setRenders((prevRenders) => prevRenders + 1);
  }, []);

  return <div>{render("Second", renders)}</div>;
}

export default Second;
