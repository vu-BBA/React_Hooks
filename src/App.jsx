
import './App.css'
import { List_keys } from './list&key'
import { USeCallBack } from './ReactHooks/UseCallback'
import { UseEffect } from './ReactHooks/UseEffect'
import { USeMemo } from './ReactHooks/UseMemo'
import { UseRef } from './ReactHooks/UserefHook'
import { Usestate } from './ReactHooks/UseState'
import { ToDo } from './ToDoApp'
import  { UseContext }  from './ReactHooks/UseContext'


function App() {


  return (
    <>
      <Usestate />
      <UseEffect />
      <USeCallBack /> 
      <USeMemo />
      {/* <List_key /> */}
      <UseRef />
      <UseContext />
      <ToDo />
      
    </>
  )
}

export default App
