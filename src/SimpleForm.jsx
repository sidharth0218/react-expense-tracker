import React from 'react'
import {useState} from 'react'

export default function SimpleForm() {
    const[Name,setName]=useState("")
    const[Email,setEmail]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(Name, Email);
        
    }
  return (
  <form onSubmit={handleSubmit}>
            <h2>React Form Example</h2>

            <input
                type="text"
                placeholder="Name"
                value={Name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button type="submit">Submit</button>
        </form> )
}
