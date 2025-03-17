import React, {
	createContext,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import ExpenseService from "../../../services/expenses.service"

interface IExpensesContext {
	expenses: ExpenseEntity[]
	originalExpenses: ExpenseEntity[]
	setExpenses: React.Dispatch<React.SetStateAction<ExpenseEntity[]>>
}

const ExpensesContext = createContext<IExpensesContext>({
	originalExpenses: [],
	expenses: [],
	setExpenses: () => {},
})

export const useExpenses = () => useContext(ExpensesContext)

export default function ExpensesProvider({
	children,
}: {
	children: React.ReactNode
}) {
	const QExpenses = useQuery<ExpenseEntity[]>({
		queryKey: [QueryKeys.EXPENSES],
		queryFn: ExpenseService.getExpenses,
	})

	const originalExpenses = useMemo(
		() => QExpenses?.data ?? [],
		[QExpenses?.data]
	)

	const [expenses, setExpenses] = useState<ExpenseEntity[]>([])

	useEffect(() => {
		setExpenses(originalExpenses)
	}, [originalExpenses])

	const value: IExpensesContext = {
		originalExpenses,
		expenses,
		setExpenses,
	}

	return <ExpensesContext value={value}>{children}</ExpensesContext>
}
