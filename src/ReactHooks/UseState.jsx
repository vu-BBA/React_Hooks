
import {useState} from "react";

export function Usestate(){
  const [count, setCount]=useState(1);
return(
  <>
  <h1>useState</h1>
  <p>useState is used to store data in a component and update UI when data changes.
  React, remember this value and re-render when it changes.
  </p>
  <p>
    Example...
  </p>
  <h2 >{count}</h2>
  <button onClick={() =>setCount(count+1)}>increment</button>
  </>
);
}