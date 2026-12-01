import React from 'react'
import {useState} from 'react'

export default function form() {
    const[Name,setName]=useState("Guest")
   
  return (
    <div>form 
        <input type="text" placeholder="Enter the name" value={Name === "Peter" ? "" : Name} onChange={(e)=>{setName(e.target.value === "" ? "Peter" : e.target.value)}}></input>
        Name is {Name}
    </div>
  )
}
