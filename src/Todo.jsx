import {useState} from 'react'

export default function Todo() {
    const[newTodo,setTodoName]=useState('')
    const[todos,setTodos]=useState([])
    function handleSubmit(e){
      e.preventDefault();
      if(newTodo)
        setTodos([...todos,{text:newTodo,completed:false}])
        console.log(newTodo);
        setTodoName('')
    }
    function handleDelete(index){
      console.log(index);
      const newSk=[...todos]
       newSk[index].completed=!todos[index].completed
       setTodos(newSk)
    }
  return (
    <><div>Todo</div>
    <h1>TODO APP</h1>
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" value={newTodo} onChange={(e) => setTodoName(e.target.value)} />
        <button type="submit">Add</button>
        <ul>
          {todos.map((todo,index)=>(  <li key={index}>
             
            <span style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>{todo.text}</span> 
            <button onClick={()=>{handleDelete(index)}}>Delete</button>
          </li>
          ))}
        
          </ul>
        
        </form></>

  )
}
