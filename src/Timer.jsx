import {useState, useEffect } from 'react'

function Timer() {
  const[second,setSecond]=useState(0)
  

   useEffect(()=>{
    const interval=setInterval(()=>{
      setSeconds((prev)=>prev+1)
    },1000)
        return () =>{
          clearInterval(interval);
          console.log("Timer Cleared");
          
        }
   },[])
  return (
    <div>UseEffect
      <h2>Count: {count}</h2>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default Timer