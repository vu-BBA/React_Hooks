import { useState, useMemo } from "react";

export function USeMemo(){
  const [count, setCount] = useState(0);
  
  // useMemo remembers the value
  const square = useMemo(() => {
    console.log("Calculating square...");
    return count * count;
  }, [count]);
  return(
    <>
    <h1>useMemo</h1>
    <p>useMemo is a React Hook that memoizes a value.
     It computes a value and remembers it until the dependencies change.</p>
     <p>Example...</p>
    <h1>Count: {count}</h1>
      <h2>Square: {square}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}