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
import moment from "moment"
import { monthsList } from "../../../constants/months"

interface IExpensesContext {
	expenses: ExpenseEntity[]
	originalExpenses: ExpenseEntity[]
	setExpenses: React.Dispatch<React.SetStateAction<ExpenseEntity[]>>
	selectedMonth: string | null
	setSelectedMonth: React.Dispatch<React.SetStateAction<string | null>>
	selectedQuarter: number | null
	setSelectedQuarter: React.Dispatch<React.SetStateAction<number | null>>
	selectedYear: number | null
	setSelectedYear: React.Dispatch<React.SetStateAction<number | null>>
	filteredExpenses: ExpenseEntity[]
}

const ExpensesContext = createContext<IExpensesContext>({
	originalExpenses: [],
	expenses: [],
	setExpenses: () => {},
	selectedMonth: monthsList[0],
	setSelectedMonth: () => {},
	selectedQuarter: 1,
	setSelectedQuarter: () => {},
	selectedYear: 2025,
	setSelectedYear: () => {},
	filteredExpenses: [],
})

export const useExpenses = () => useContext(ExpensesContext)

export default function ExpensesProvider({
	children,
}: {
	children: React.ReactNode
}) {
	const [selectedMonth, setSelectedMonth] = useState<string | null>(
		monthsList[moment().month()]
	)
	const [selectedQuarter, setSelectedQuarter] = useState<number | null>(null)
	const [selectedYear, setSelectedYear] = useState<number | null>(null)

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

	const filteredExpenses = useMemo(() => {
		return expenses.filter(exp => {
			const expenseDate = exp.date

			if (selectedYear) {
				if (expenseDate.getFullYear() !== selectedYear) return false
			}

			if (selectedQuarter) {
				const q = moment.utc(expenseDate).quarter()
				if (q !== selectedQuarter) return false
			}

			if (selectedMonth) {
				const m = moment.utc(expenseDate).month()
				const monthItem = monthsList[m]
				if (monthItem !== selectedMonth) return false
			}
			return true
		})
	}, [expenses, selectedMonth, selectedQuarter, selectedYear])

	const value: IExpensesContext = {
		originalExpenses,
		expenses,
		setExpenses,
		selectedMonth,
		setSelectedMonth,
		selectedQuarter,
		setSelectedQuarter,
		selectedYear,
		setSelectedYear,
		filteredExpenses,
	}

	return <ExpensesContext value={value}>{children}</ExpensesContext>
}
