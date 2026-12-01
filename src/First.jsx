import {useState, useEffect } from 'react'

function first() {
  const[count,setCount]=useState(0)
  const[name,setName]=useState("")

   useEffect(()=>{
    document.title=`Count is ${count}`;
    console.log("reload  again !");
    
   },[count])
  return (
    <div>useEffect
      <h2>Count: {count}</h2>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default first