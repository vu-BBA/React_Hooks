import {useState,useCallback } from 'react'

export function USeCallBack(){

const [count, setCount] = useState(0);

// without useCallback hook
 const increment = () => setCount(count + 1);

// with useCallbck hook
const increments = useCallback(()=>{
setCount(count+1)
},[count]);

return(
  <>
  <h1>work with USeCallBack</h1>
  <p>useCallback is a React Hook that memoizes a function.It returns the SAME function reference between renders
   Until its dependencies change Without useCallback. 
   In React, functions are recreated on every render. but with useCallback no recreated every render so save memory and performance </p>
   <p>Browser memory is very important for React, performance, and real-world apps.
     <ul>Two type of memory
      <li>
        Heap Memory
      </li>
      <li>Call Stack</li>
      </ul> </p>
  <p>{count}</p>
 <button onClick={increment}>count++</button>
  <button onClick={increments}>count++</button>
  </>
)
}