import  {useState} from 'react'

export default function UserProfile() {
    const[name,setname]=useState("Siddharth  kashyap")
    const[age,setage]=useState(28)

  return (
    <div>UserProfile name:{name} age:{age}
        <button onClick={()=>setname("Shalu")}>Change name</button>
        <button onClick={()=>setage(age+1)}>Change Age</button>
    </div>

  )
}
