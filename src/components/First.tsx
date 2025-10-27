import { useEffect, useState } from "react";
import useRender from "./useRender";

type FirstProps = {
  counter: number;
};

function First({ counter }: Readonly<FirstProps>) {
  const [renders, setRenders] = useState(0);
  const { render } = useRender();

  useEffect(() => {
    setRenders((prevRenders) => prevRenders + 1);
  }, [counter]);

  return (
    <div>
      {render("First", renders)}
    </div>
  );
}

export default First;
