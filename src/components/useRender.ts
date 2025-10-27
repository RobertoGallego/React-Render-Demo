import { useEffect, useState } from "react";

const useRender = (initialState: number = 0) => {
  const [counter, setCounter] = useState(initialState);
  const render = (name: string, renders: number = 0) => `(${renders}) Render ${name} element`;

  useEffect(() => {
    const intervalo = setInterval(() => {
      setCounter((prevContador) => prevContador + 1);
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return { counter, render };
};

export default useRender;
