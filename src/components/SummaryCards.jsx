import { formatMoney } from '../utils/format'

// 本月收入 / 支出 / 結餘三張卡片
export default function SummaryCards({ income, expense }) {
  const balance = income - expense
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
        <p className="text-xs text-slate-400">本月收入</p>
        <p className="mt-1 text-lg font-bold text-brand-600">
          {formatMoney(income)}
        </p>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
        <p className="text-xs text-slate-400">本月支出</p>
        <p className="mt-1 text-lg font-bold text-rose-500">
          {formatMoney(expense)}
        </p>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
        <p className="text-xs text-slate-400">結餘</p>
        <p
          className={`mt-1 text-lg font-bold ${
            balance >= 0 ? 'text-slate-800' : 'text-rose-500'
          }`}
        >
          {formatMoney(balance)}
        </p>
      </div>
    </div>
  )
}
