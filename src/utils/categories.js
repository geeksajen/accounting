// 支出與收入分類定義（emoji 圖示 + 顯示色，用於列表與統計）
export const EXPENSE_CATEGORIES = [
  { key: 'food', label: '餐飲', icon: '🍜', color: '#f97316' },
  { key: 'transport', label: '交通', icon: '🚌', color: '#3b82f6' },
  { key: 'shopping', label: '購物', icon: '🛍️', color: '#ec4899' },
  { key: 'entertainment', label: '娛樂', icon: '🎮', color: '#a855f7' },
  { key: 'housing', label: '居住', icon: '🏠', color: '#14b8a6' },
  { key: 'medical', label: '醫療', icon: '💊', color: '#ef4444' },
  { key: 'other_expense', label: '其他', icon: '📦', color: '#64748b' },
]

export const INCOME_CATEGORIES = [
  { key: 'salary', label: '薪資', icon: '💼', color: '#10b981' },
  { key: 'bonus', label: '獎金', icon: '🎁', color: '#22c55e' },
  { key: 'investment', label: '投資', icon: '📈', color: '#0ea5e9' },
  { key: 'other_income', label: '其他', icon: '💰', color: '#84cc16' },
]

const ALL = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]

export function getCategory(key) {
  return ALL.find((c) => c.key === key) || { key, label: key, icon: '❓', color: '#94a3b8' }
}

export function categoriesByType(type) {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}
