import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";


const IncomeExpense = () => {
  const [value, setValue] = useState("");

  const dispatch = useDispatch();
  const { income, expense } = useSelector((state) => state);

  const addIncome = () => {
    dispatch({ type: "ADD_INCOME", payload: value });
    setValue("");
  }

  const addExpense = () => {
    dispatch({ type: "ADD_EXPENSE", payload: value });
    setValue("");
  }

  return (
    <>
   <div>
    <input type="number" value={value} onChange={(e) => setValue(Number(e.target.value)) } /> <br /> <br />
    <button onClick={addIncome}>Add Income</button>
    <button onClick={addExpense}>Add Expense</button>

   </div>
   
   <div>
    <h1>Finance Tracker</h1>
    <p>Income: {income}</p>
    <p>Expense: {expense}</p>
    <p>Balance: {income - expense}</p>
   </div>

   </>
  );
};

export default IncomeExpense;