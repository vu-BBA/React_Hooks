import {useEffect, useState} from "react";
 
export function UseEffect(){

  const [count, setCount]=useState(0)

  useEffect(()=>{
    console.log("count changed:", count);
  },[count]);

  return(
    <>
    <h1> useEffect </h1>
    <p>Run side effects seEffect runs extra work like: API calls ,timers ,event listeners,logging </p>
    <p>Example...  [] → run once ,[count] → run when count changes, no array → run on every render</p>
    <p>{count}</p>
    <button onClick={()=> setCount(count+1)}>increment</button>
    </>
  );
}