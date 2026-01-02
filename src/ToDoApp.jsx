import {useState} from 'react'
import { MdDelete } from "react-icons/md";

export function ToDo(){
let [todo, settodo]= useState([])


  let submitTodo=(e)=>{
    let todoName=e.target.todo.value;
    if(!todo.includes(todoName)){
      let  finalDoto=[...todo, todoName]
      settodo(finalDoto)
    }
    else{
    alert("todo Name already exists....")   
    }
   
    e.preventDefault();
    
  }
  let list =todo.map((value, index)=>{
    return(
      <ToDoItem value={value}  key={index} indexNumber ={index}
      todo={todo}
      settodo={settodo}/>
    )
  })
  
return(
  <div className="ToDo">
  <h1>ToDo List</h1>
  <form action="" onSubmit={submitTodo}>
    <input type="text" name="todo" id="" 
    placeHolder="Add Item"
    /> <button>save</button>
    </form>
    <ul>
     {list}
    </ul>
  </div>
)
}

function ToDoItem({value, indexNumber, todo, settodo}){
  let[status, setstatus]= useState(false)
  let deleteRow=()=>{
    let finalData= todo.filter((v,i)=>i!=indexNumber)
    settodo(finalData)
  }
  let checkStatus=()=>{
    setstatus(!status)
  }
  return(
    <div className="list">
    <li className={(status)? "OtherStatus":"" } onClick={checkStatus}>{indexNumber+1}:  {value} 
    <span onClick={deleteRow} className="delete-icon"><MdDelete />
    </span></li>
    </div>
  )
}