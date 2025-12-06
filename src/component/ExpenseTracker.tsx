import { useState } from "react";
import { useExpenseStore } from "../store/useExpenseStore";

interface Expense {
  id: string;
  amount: number;
  description: string;
  date: string;
}

const ExpenseTracker = () => {
  const { expenses, addExpense, removeExpense } = useExpenseStore();
  const [amount, setAmount] = useState<number>(0);
  const [description, setDescription] = useState<string>("");
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleExpenseSave = () => {
    if (amount <= 0 || description.trim() === "") {
      alert("Please enter a valid amount and description.");
      return;
    }
    const newExpense: Expense = {
      id: Math.random().toString(36),
      amount,
      description,
      date: new Date().toISOString(),
    };
    addExpense(newExpense);
    setAmount(0);
    setDescription("");
  };

  const handleExpenseUpdate = () => {
    if (!editingExpense) return;
    if (amount <= 0 || description.trim() === "") {
      alert("Please enter a valid amount and description.");
      return;
    }
    const updatedExpense: Expense = {
      ...editingExpense,
      amount,
      description,
      date: new Date().toISOString(),
    };
    removeExpense(editingExpense.id);
    addExpense(updatedExpense);
    setEditingExpense(null);
    setAmount(0);
    setDescription("");
  };
  const handleCancel = () => {
    setEditingExpense(null);
    setAmount(0);
    setDescription("");
  };
  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setAmount(expense.amount);
    setDescription(expense.description);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-tr from-pink-400 to-blue-500">
      <div className="w-full max-w-xl rounded-lg shadow-lg bg-white p-8">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
          Expense Tracker
        </h1>
        <div className="space-y-3 mb-6">
          <input
            type="number"
            placeholder="Enter expense amount"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value))}
          />
          <textarea
            placeholder="Enter expense description"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="w-full flex flex-row gap-4 justify-between">
            {editingExpense ? (
              <>
                <button
                  className="bg-linear-to-tr from-pink-400 to-blue-500 hover:scale-105 transition-all ease-in-out duration-300 text-white w-full rounded py-2 px-5 cursor-pointer"
                  onClick={handleExpenseUpdate}
                >
                  Update Changes
                </button>
                <button
                  className="bg-gray-400 hover:scale-105 transition-all ease-in-out duration-300 text-white w-full rounded py-2 px-5 cursor-pointer"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="bg-linear-to-tr from-pink-400 to-blue-500 hover:scale-105 transition-all ease-in-out duration-300 text-white w-full rounded py-2 px-5 cursor-pointer"
                  onClick={handleExpenseSave}
                >
                  Save
                </button>
                <button
                  className="bg-gray-400 hover:scale-105 transition-all ease-in-out duration-300 text-white w-full rounded py-2 px-5 cursor-pointer"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id} className="w-full bg-blue-50 rounded-lg p-4">
              <div className="w-full flex flex-row gap-4 justify-between">
                <p>{expense.description}</p>
                <p className="text-xl font-bold text-purple-700">
                  {expense.amount}
                </p>
              </div>

              <div className="w-full flex flex-row gap-4 justify-between mt-4">
                <button
                  className="px-3 py-2 text-white bg-blue-500 hover:bg-blue-600 rounded"
                  onClick={() => handleEdit(expense)}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-2 text-white bg-red-500 hover:bg-red-600 rounded"
                  onClick={() => removeExpense(expense.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExpenseTracker;
