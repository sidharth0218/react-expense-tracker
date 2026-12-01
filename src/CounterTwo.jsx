import  {useState} from 'react'
export default  function CounterTwo(){
const [counterTwo, setCounterTwo] = useState(0)
const increaseCounterTwo = () => { 
    setCounterTwo(counterTwo+5)
}
const decreaseCounterTwo = () => {
    if(counterTwo>0){
    setCounterTwo(counterTwo-5)
    }
}
return (
    <>
    <h1>Count:{counterTwo}</h1>
    <button onClick={increaseCounterTwo}>Increase</button>
    <button onClick={decreaseCounterTwo}>Decrease</button>
    </>
)

}