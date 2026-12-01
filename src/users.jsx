import {useState,useEffect} from 'react'

function users() {
    const [users,setUsers]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users").then(response =>response.json()).then(json =>setUsers(json))
    },[])
  return (
    <div>users
        {users.map((K)=>(
            <li key={K.id}>{K.name}</li>
        ))}
    </div>
  )
}

export default users