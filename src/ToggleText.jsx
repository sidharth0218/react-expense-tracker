import {useState} from 'react'

function ToggleText() {
    const[isvisible,SetIsvisible]=useState(false)
  return (
    <>
    <button onClick={()=> SetIsvisible(!isvisible)}>{isvisible ? "Hide ❤️" : "Show"}ToggleText</button>
    
    </>
  )
}

export default ToggleText