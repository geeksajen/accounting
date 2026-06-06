// 金額格式化（含千分位），統一以新台幣顯示
export function formatMoney(n) {
  const num = Number(n) || 0
  return num.toLocaleString('zh-TW', { maximumFractionDigits: 0 })
}

// yyyy-mm-dd 字串（給 <input type="date"> 與排序使用）
export function todayStr() {
  const d = new Date()
  const tz = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return tz.toISOString().slice(0, 10)
}

// 取得 yyyy-mm 字串（本月鍵值）
export function monthKey(dateStr) {
  return (dateStr || todayStr()).slice(0, 7)
}
