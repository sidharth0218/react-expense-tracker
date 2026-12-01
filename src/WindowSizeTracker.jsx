import {useState} from 'react'

function WindowSizeTracker() {
    const [width,setWidth]=useState(window.innerWidth)
  return (
    <div>WindowSizeTracker : {width}px</div>
  )
}

export default WindowSizeTracker