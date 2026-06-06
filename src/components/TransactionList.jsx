import { getCategory } from '../utils/categories'
import { formatMoney } from '../utils/format'

// 帳目列表：依日期分組顯示，每筆可刪除
export default function TransactionList({ items, onRemove }) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-400 shadow-sm ring-1 ring-slate-100">
        還沒有任何紀錄，從左邊記第一筆吧 ✍️
      </div>
    )
  }

  // 依日期分組
  const groups = {}
  for (const t of items) {
    ;(groups[t.date] = groups[t.date] || []).push(t)
  }
  const dates = Object.keys(groups).sort((a, b) => (a < b ? 1 : -1))

  return (
    <div className="space-y-4">
      {dates.map((date) => {
        const dayItems = groups[date]
        const dayTotal = dayItems.reduce(
          (s, t) => s + (t.type === 'income' ? t.amount : -t.amount),
          0,
        )
        return (
          <div key={date}>
            <div className="mb-1 flex items-center justify-between px-1 text-xs text-slate-400">
              <span>{date}</span>
              <span>
                {dayTotal >= 0 ? '+' : '−'}
                {formatMoney(Math.abs(dayTotal))}
              </span>
            </div>
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
              {dayItems.map((t) => {
                const cat = getCategory(t.category)
                const isIncome = t.type === 'income'
                return (
                  <div
                    key={t.id}
                    className="group flex items-center gap-3 border-b border-slate-50 px-4 py-3 last:border-0"
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg"
                      style={{ backgroundColor: `${cat.color}1a` }}
                    >
                      {cat.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-700">
                        {cat.label}
                      </p>
                      {t.note && (
                        <p className="truncate text-xs text-slate-400">{t.note}</p>
                      )}
                    </div>
                    <span
                      className={`shrink-0 text-sm font-semibold ${
                        isIncome ? 'text-brand-600' : 'text-slate-700'
                      }`}
                    >
                      {isIncome ? '+' : '−'}
                      {formatMoney(t.amount)}
                    </span>
                    <button
                      onClick={() => onRemove(t.id)}
                      title="刪除"
                      className="shrink-0 rounded-lg px-2 py-1 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                    >
                      ✕
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
