import {useState, useEffect, useRef} from 'react'

export function UseRef(){
  const [count, setCount]=useState(0)
  let a = useRef(0);
 const ref = useRef();
  useEffect(()=>{
   a.current = a.current + 1;
  console.log(`Rerendering  and the value of a is ${a.current}...`)
  },[count]);

  function handle(){
    setCount(count+1)
  ref.current.style.backgroundColor= count%2==0 ? "green" : "red" ; 
  ref.current.style.color="gray";
  }
  return(
    <>
       <h1>UseRef</h1>
       <p> useRef creates a mutable container that survives re-renders 
        but does NOT cause re-render when its value changes.
        We want to remember something
        But we don’t want UI to re-render </p>
        <p >example {count}</p>
        <button ref={ref} onClick={handle} >+</button>
    </>
  )
}