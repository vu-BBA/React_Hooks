
import './App.css'
import { List_keys } from './list&key'
import { USeCallBack } from './ReactHooks/UseCallback'
import { UseEffect } from './ReactHooks/UseEffect'
import { USeMemo } from './ReactHooks/UseMemo'
import { Usestate } from './ReactHooks/UseState'
import { ToDo } from './ToDoApp'


function App() {


  return (
    <>

      <Usestate />
      <UseEffect />
      <USeCallBack /> 
      <USeMemo />
      {/* <List_key /> */}
       <ToDo />
      
      
     
    </>
  )
}

export default App
