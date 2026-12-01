import {useState, useEffect} from 'react'


function ExpenseItem({item,onDelete}) {
  console.log(item);
  return (
    // <div>ExpenseItem</div>
    <>
    <div className="expense-item"><span>{item.title} </span><span>₹{item.amount}</span><button onClick={()=>onDelete(item.id)}>❌</button></div>
			
    </>
  )
}

export default ExpenseItem