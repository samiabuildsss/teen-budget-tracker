export type Category = 'Food' | 'Fun' | 'Shopping' | 'Transport' | 'Gaming' | 'Other'
export type IncomeSource = 'Allowance' | 'Job' | 'Gift' | 'Side hustle'

export type Transaction = {
  id: string
  label: string
  amount: number
  type: 'income' | 'expense'
  category: Category | IncomeSource
  date: string
}

export type Goal = {
  id: string
  name: string
  target: number
  saved: number
  due: string
}

export const EXPENSE_CATEGORIES: Category[] = ['Food', 'Fun', 'Shopping', 'Transport', 'Gaming', 'Other']
export const INCOME_SOURCES: IncomeSource[] = ['Allowance', 'Job', 'Gift', 'Side hustle']

export const MONTHLY_BUDGET: Record<Category, number> = {
  Food: 60,
  Fun: 40,
  Shopping: 50,
  Transport: 25,
  Gaming: 30,
  Other: 20,
}

export const STARTING_BALANCE = 142.5

export const SEED_GOALS: Goal[] = [
  { id: 'g1', name: 'New headphones', target: 180, saved: 126, due: '2027-02-14' },
  { id: 'g2', name: 'Summer concert trip', target: 350, saved: 95, due: '2027-06-20' },
  { id: 'g3', name: 'First car fund', target: 2500, saved: 410, due: '2028-09-01' },
]

export const SEED_TRANSACTIONS: Transaction[] = [
  { id: 't1', label: 'Weekly allowance', amount: 20, type: 'income', category: 'Allowance', date: '2026-12-26' },
  { id: 't2', label: 'Boba with friends', amount: 7.5, type: 'expense', category: 'Food', date: '2026-12-25' },
  { id: 't3', label: 'Dog walking — Mrs. Lee', amount: 30, type: 'income', category: 'Side hustle', date: '2026-12-23' },
  { id: 't4', label: 'Bus pass top-up', amount: 15, type: 'expense', category: 'Transport', date: '2026-12-22' },
  { id: 't5', label: 'Game skin bundle', amount: 12, type: 'expense', category: 'Gaming', date: '2026-12-20' },
  { id: 't6', label: 'Holiday gift from Grandma', amount: 50, type: 'income', category: 'Gift', date: '2026-12-19' },
  { id: 't7', label: 'Thrift store hoodie', amount: 18, type: 'expense', category: 'Shopping', date: '2026-12-17' },
  { id: 't8', label: 'Movie night', amount: 14, type: 'expense', category: 'Fun', date: '2026-12-14' },
  { id: 't9', label: 'Lunch out', amount: 11.25, type: 'expense', category: 'Food', date: '2026-12-10' },
]

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function formatMoney(value: number) {
  return currency.format(value)
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
