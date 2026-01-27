import React,{useContext} from 'react';
import { CO2Context } from './useco2';
 export function UseContext() {
 const cou = useContext(CO2Context);
  return(
     <>
     <CO2Context.Provider value={cou}>
     <h1>useContext</h1>
     <p>useContext is used to share data between components without passing props again and again.</p>
     </CO2Context.Provider>
     </>
  )
}
