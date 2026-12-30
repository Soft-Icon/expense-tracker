import { ExpenseItem } from "./ExpenseItem"
import { EmptyArray } from "./EmptyArray"
import './ExpenseList.css'

export function ExpenseList({expenses, onDelete}){
    return(
        <div className="expense-list">
            {expenses.length > 0?
             expenses.map((expense) => (
               <ExpenseItem key={expense.id}
                id= {expense}
                title= {expense.title}
                amount={expense.amount}
                category={expense.category}
                onDelete={onDelete}
                />        
           )):

           <EmptyArray />
 
           }               
        </div>
    );
}