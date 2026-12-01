import {useState} from 'react'


function Validation() {
    // const[formData,setFormData]=useState({name:"",email:"",password:""})
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");  
    const[error,setError]=useState(""); 
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(e.target);
        console.log(name); 
          if (!name || !email || !password) {
        console.log("Please fill all fields");
        setError("Please fill all fields");
    } else {
        console.log("Form submitted successfully");
        setError("");
        alert("Form submitted successfully");
    }}
  return (
    <>
    <div>Validation</div>
    <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={name} onChange={(e)=> setName(e.target.value)} />
    <br/>
    <input type="email" name="email" value={email} onChange={(e)=> setEmail(e.target.value)} />
    <br/>
    <input type="password" name="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
    <br/>
    <button type="submit">Submit</button>
    </form>
    <p style={{ color: "red" }}>{error}</p>
    </>
  )
}

export default Validation