import { useState,useEffect } from 'react'
import ExpenseForm from "./ExpenseForm"
import ExpenseList from "./ExpenseList"
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import MLK from './Hello'
import DSA from './Test'
import CounterTwo from './CounterTwo'
import Buttonclick from './Button'
import ToggleText from './ToggleText'
import UserProfile from  './UserProfile'
import Form from './form'
// import SimpleForm from './SimpleForm'
import MultiForm from './MultiForm'
// import Validation from './Validation'
// import Todo from './Todo'
import First from './First'
import  WindowSizeTracker from './WindowSizeTracker'
import  User from  './users'
import {BrowserRouter as Router, Routes,Route,Link,useParams} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from  "./Home"
import MovieDetails from './components/MovieDetails'
// import About from "./About"
import Contact from  "./Contact"


function App() {
  const [expense,setExpense]=useState(()=>{
    const saved=localStorage.getItem("expense");
    if(saved){
      return JSON.parse(saved);
    } else{
      return [];
    } 
  })
  useEffect(()=>{
    localStorage.setItem("expense",JSON.stringify(expense))
  },[expense])

  const addExpense=(expense)=>{
    setExpense((prev)=>[...prev,expense])
  }
  const deleteExpense=(id)=>{
    setExpense((item)=>item.filter((expense)=>expense.id!==id))
  }
  const totalExpense=expense.reduce((total,item)=>total+item.amount,0)
  // const [count, setCount] = useState(0)
  // const name="Diwali";
  // let test=<h1>Hello,{name}</h1>;
  //   function Sid() {
  //     console.log(useParams())
  //     const { id }=useParams()
  // return (
  //   <h1>User id {id}</h1>
  // )}

  // function NotFound() {
  //   return <h4>404 Not found</h4>
  // }
  // function Message(){
  //   alert("SDfs"); 
  // }
  // function ByeMessage(){
  //   alert("Goodbye!"); 
  // }

  
  return (
      // <div className="app-container">
      <>
		<h1>💰 Expense Tracker</h1>
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/movie/:id" element={<MovieDetails/>}></Route> 
      </Routes>
    </Router>
    
	


    {/* <ExpenseForm onAddExpense={addExpense}/> */}
		{/* <form className="expense-form">
			<input placeholder="Expense Title" type="text" />
			<input placeholder="Amount ₹" type="number" />
			<button type="submit">Add Expense</button>
		</form> */}
		{/* <h3 className="total">Total Expense: ₹{totalExpense.toFixed(2)}</h3> */}
    {/* <ExpenseList onDeleteExpense={deleteExpense} expenses={expense}/> */}
		{/* <div className="expense-list">
			<div className="expense-item"><span>Internet Charges </span><span>₹500</span><button>❌</button></div>
			<div className="expense-item"><span>Train Ticket</span><span>₹250</span><button>❌</button></div>
		</div> */}
	{/* // </div> */}
  </>
  )
}

export default App
