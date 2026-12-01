import {useEffect,useState} from 'react'
import ExpenseItem from './ExpenseItem'

function ExpenseList({onDeleteExpense,expenses}) {
  if(expenses.length===0){
    return <h4>No list Yet</h4>
  }

  return (
    // <div>ExpenseList</div>
    <div className="expense-list">
    {expenses.map((item)=>(
        <ExpenseItem  item={item} key={item.id} onDelete={onDeleteExpense} />
      ))}    
			
		</div>
  )
}

export default ExpenseList