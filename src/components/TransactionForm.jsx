import { useState } from 'react'
import { categoriesByType } from '../utils/categories'
import { todayStr } from '../utils/format'

// 記一筆帳的表單：收入/支出切換、金額、分類、日期、備註
export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [date, setDate] = useState(todayStr())
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [err, setErr] = useState('')

  const cats = categoriesByType(type)

  // 切換收入/支出時，把分類重設成該類型的第一個
  const switchType = (t) => {
    setType(t)
    setCategory(categoriesByType(t)[0].key)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErr('')
    const amt = Number(amount)
    if (!amt || amt <= 0) {
      setErr('請輸入大於 0 的金額')
      return
    }
    setSubmitting(true)
    try {
      await onAdd({ type, amount: amt, category, note, date })
      // 成功後保留類型與日期，清空金額與備註，方便連續記帳
      setAmount('')
      setNote('')
    } catch (e2) {
      setErr(e2.message || '新增失敗，請稍後再試')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100"
    >
      {/* 收入 / 支出切換 */}
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => switchType('expense')}
          className={`rounded-lg py-2 text-sm font-semibold transition ${
            type === 'expense'
              ? 'bg-white text-rose-600 shadow'
              : 'text-slate-500'
          }`}
        >
          − 支出
        </button>
        <button
          type="button"
          onClick={() => switchType('income')}
          className={`rounded-lg py-2 text-sm font-semibold transition ${
            type === 'income'
              ? 'bg-white text-brand-600 shadow'
              : 'text-slate-500'
          }`}
        >
          + 收入
        </button>
      </div>

      {/* 金額 */}
      <label className="mb-1 block text-xs font-medium text-slate-500">金額</label>
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          NT$
        </span>
        <input
          type="number"
          inputMode="numeric"
          min="0"
          step="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
          className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-3 text-lg font-semibold focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
      </div>

      {/* 分類 */}
      <label className="mb-1 block text-xs font-medium text-slate-500">分類</label>
      <div className="mb-4 grid grid-cols-4 gap-2">
        {cats.map((c) => (
          <button
            type="button"
            key={c.key}
            onClick={() => setCategory(c.key)}
            className={`flex flex-col items-center gap-1 rounded-xl border py-2 text-xs transition ${
              category === c.key
                ? 'border-brand-500 bg-brand-50 text-brand-700'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="text-xl">{c.icon}</span>
            {c.label}
          </button>
        ))}
      </div>

      {/* 日期 */}
      <label className="mb-1 block text-xs font-medium text-slate-500">日期</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="mb-4 w-full rounded-xl border border-slate-200 px-3 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
      />

      {/* 備註 */}
      <label className="mb-1 block text-xs font-medium text-slate-500">備註（選填）</label>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="例：午餐、捷運…"
        maxLength={50}
        className="mb-4 w-full rounded-xl border border-slate-200 px-3 py-2.5 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
      />

      {err && <p className="mb-3 text-sm text-rose-600">{err}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
      >
        {submitting ? '記帳中…' : '記一筆'}
      </button>
    </form>
  )
}
