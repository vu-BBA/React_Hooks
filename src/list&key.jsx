
export function List_keys(){
  // let fruits=["Apple", "mango", "kiwi"]
  let users =[
    {id:1, name:"Ahmad" , email:"ahmad@gmail"},
    {id:2 , name:"hadia", email:"hadia@gamail"},
    {id:3, name:"Ali", email:"ali@gmail"}
  ];
  return(
    
    <>
   {/* <ul>
   {/* {fruits.map((fruit)=>( //// simple method 
    <li>{fruit}</li>
   ))}  */}
   {/* {fruits.map((fruit, index)=>(     ////// this is key work
   <li key={index}>{fruit}</li>
   ))} */} 
   {/* </ul> */} 

  <ul>
    {users.map((user)=>(
     <p key={user.id}>
     {user.name}  is {user.email} is{user.id}
    </p>
    ))}
  </ul>
    </>
  )
}