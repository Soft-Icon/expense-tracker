import { useState, useEffect } from 'react';
import './App.css'
import { ExpenseForm } from './ExpenseForm.jsx';
import {Header} from './Header.jsx'
import { Summary } from './Summary.jsx';
import { FilterBar } from './FilterBar.jsx';
import { ExpenseList } from './ExpenseList.jsx';


function App() {
  const dummyExpenses =  [
    {
      id : 1,
      title: "Dinner",
      amount: 500,
      category: "Food"
    }, 
    {
      id : 2,
      title: "Uber",
      amount: 1000,
      category: "Transport"
    },
    {
      id : 3,
      title: "Electricity Bill",
      amount: 5000,
      category: "Bills"
    },
    {
      id : 4,
      title: "Lunch",
      amount: 1500,
      category: "Food"

    }
  ]
  const [expenses, setExpenses] =useState(()=> {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : dummyExpenses
})

useEffect(() => { localStorage.setItem("expenses", JSON.stringify(expenses))}, [expenses]);

  
  const [category, setCategory] = useState('All')
  const [currency, setCurrency] = useState("₦ Naira")


  
  function addExpense(newExpenses){
      return(
      setExpenses([...expenses, newExpenses])
      
    );
    
  }

const deleteExpense = (expenseToBeDeleted) => {
  const newExpenses = expenses.filter(
    (currentExpense) => expenseToBeDeleted.id !== currentExpense.id);

  setExpenses(newExpenses)
  
}

  const filteredExpense = expenses.filter((expense) => 
    category === "All" || expense.category === category)

   
  return(
    <>
      <Header />
      <Summary expenses={filteredExpense}
      currency= {currency}
      setCurrency = {setCurrency} />
      <ExpenseForm 
      addExpense={addExpense} />
      <FilterBar
      setCategory = {setCategory}
      category={category} />
      <ExpenseList 
      expenses={filteredExpense}
      onDelete={deleteExpense} />

    </>
  );
}
export default App
