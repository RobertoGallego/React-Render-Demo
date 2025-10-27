import { useEffect, useState } from "react";
import useRender from "./useRender";

function Third() {
  const [renders, setRenders] = useState(0);
  const { render } = useRender();

  useEffect(() => {
    setRenders((prevRenders) => prevRenders + 1);
  }, []);

  return <div>{render("Third", renders)}</div>;
}

export default Third;
