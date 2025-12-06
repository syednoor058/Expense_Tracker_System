import {create} from 'zustand';

interface Expense {
    id: string;
    amount: number;
    description: string;
    date: string;
}

interface ExpenseStore {
    expenses: Expense[];
    addExpense: (expense: Expense) => void;
    removeExpense: (id: string) => void;
}

export const useExpenseStore = create<ExpenseStore>((set) => ({
    expenses: [],
    addExpense: (expense) => set((state) => ({
        expenses: [...state.expenses, expense],
    })),
    removeExpense: (id) => set((state) => ({
        expenses: state.expenses.filter(expense => expense.id !== id)
    }))
}))