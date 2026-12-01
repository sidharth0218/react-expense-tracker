import React from 'react'
import {useState} from 'react'

export default function MultiForm() {
    const[formData,setFormData]=useState({name:"",email:"",password:""})
    const handleClick=(e)=>{
        e.preventDefault();
        console.log(e.target);
        console.log(formData);      
        }
    const handleChange=(e)=>{
      const[name,value]=[e.target.name,e.target.value];
      setFormData((prev)=>({ ...prev,[name]:value}))
    }
  return (
    <>
    <div>MultiForm</div>
    <form onSubmit={handleClick}> 
        <h2>Form</h2>
        <input type="text" placeholder="Name" name="name" value={formData.name} onChange={handleChange}/>
        <br/>
        <input type="email" placeholder="Email" name="email" value={formData.email} onChange={handleChange}/>
        <br/>
        <input type="password" placeholder="Password" name="password" value={formData.password} onChange={handleChange}/>
        <br/>
        <label>
        <input type="radio"  name="gender" value="Male" checked={formData.gender=="Male"} onChange={handleChange}/>
        Male</label>
        <br/>
        <label>
        <input type="radio"  name="gender" value="Female" checked={formData.gender=="Female"} onChange={handleChange}/>
        Female</label>
        <br/>
        <button type="submit">Submit</button>
    </form>
    </>
  )
}
