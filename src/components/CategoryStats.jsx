import { useMemo } from 'react'
import { getCategory } from '../utils/categories'
import { formatMoney } from '../utils/format'

// 本月各分類支出占比（橫條圖）
export default function CategoryStats({ expenseItems }) {
  const stats = useMemo(() => {
    const total = expenseItems.reduce((s, t) => s + t.amount, 0)
    const byCat = {}
    for (const t of expenseItems) {
      byCat[t.category] = (byCat[t.category] || 0) + t.amount
    }
    return {
      total,
      rows: Object.entries(byCat)
        .map(([key, amount]) => ({
          ...getCategory(key),
          amount,
          pct: total ? Math.round((amount / total) * 100) : 0,
        }))
        .sort((a, b) => b.amount - a.amount),
    }
  }, [expenseItems])

  if (stats.total === 0) {
    return (
      <div className="rounded-2xl bg-white p-5 text-center text-sm text-slate-400 shadow-sm ring-1 ring-slate-100">
        本月還沒有支出紀錄
      </div>
    )
  }

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <h3 className="mb-4 text-sm font-semibold text-slate-700">本月支出分類</h3>
      <div className="space-y-3">
        {stats.rows.map((r) => (
          <div key={r.key}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-slate-600">
                {r.icon} {r.label}
              </span>
              <span className="text-slate-500">
                {formatMoney(r.amount)}
                <span className="ml-1 text-xs text-slate-400">({r.pct}%)</span>
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{ width: `${r.pct}%`, backgroundColor: r.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
