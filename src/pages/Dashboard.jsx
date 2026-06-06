import { useMemo } from 'react'
import Navbar from '../components/Navbar'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import SummaryCards from '../components/SummaryCards'
import CategoryStats from '../components/CategoryStats'
import { useTransactions } from '../hooks/useTransactions'
import { monthKey, todayStr } from '../utils/format'

export default function Dashboard() {
  const { items, loading, error, addTransaction, removeTransaction } =
    useTransactions()

  // 只取本月資料來計算總覽與分類統計
  const thisMonth = monthKey(todayStr())
  const monthItems = useMemo(
    () => items.filter((t) => monthKey(t.date) === thisMonth),
    [items, thisMonth],
  )

  const { income, expense, expenseItems } = useMemo(() => {
    let income = 0
    let expense = 0
    const expenseItems = []
    for (const t of monthItems) {
      if (t.type === 'income') income += t.amount
      else {
        expense += t.amount
        expenseItems.push(t)
      }
    }
    return { income, expense, expenseItems }
  }, [monthItems])

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <SummaryCards income={income} expense={expense} />

        <div className="mt-5 grid gap-5 lg:grid-cols-[360px_1fr]">
          {/* 左欄：記帳表單 + 分類統計 */}
          <div className="space-y-5">
            <TransactionForm onAdd={addTransaction} />
            <CategoryStats expenseItems={expenseItems} />
          </div>

          {/* 右欄：帳目列表 */}
          <div>
            <h2 className="mb-3 px-1 text-sm font-semibold text-slate-500">
              所有紀錄
            </h2>
            {error && (
              <div className="mb-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
                資料載入失敗，可能需要在 Firestore 建立索引（請查看瀏覽器主控台的連結）。
              </div>
            )}
            {loading ? (
              <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-400 shadow-sm ring-1 ring-slate-100">
                載入中…
              </div>
            ) : (
              <TransactionList items={items} onRemove={removeTransaction} />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
