import { useCallback, useEffect, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from '../contexts/AuthContext'

const COLLECTION = 'transactions'

// 即時訂閱目前使用者的所有帳目，並提供新增 / 刪除操作。
// 只用單一欄位 created_at 排序，避免需要複合索引；
// date 排序由前端在 TransactionList 裡做（MVP 資料量小，效能無影響）。
export function useTransactions() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      setItems([])
      setLoading(false)
      return
    }
    setLoading(true)
    // 只用 where，不加 orderBy，避免需要複合索引；排序完全在前端做
    const q = query(
      collection(db, COLLECTION),
      where('user_id', '==', user.uid),
    )
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const raw = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
        // 依 date 降冪，同日期依 created_at（Timestamp）降冪
        raw.sort((a, b) => {
          if (a.date !== b.date) return a.date < b.date ? 1 : -1
          const aTs = a.created_at?.seconds ?? 0
          const bTs = b.created_at?.seconds ?? 0
          return bTs - aTs
        })
        setItems(raw)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err)
        setLoading(false)
      },
    )
    return () => unsubscribe()
  }, [user])

  const addTransaction = useCallback(
    async ({ type, amount, category, note, date }) => {
      if (!user) throw new Error('尚未登入')
      await addDoc(collection(db, COLLECTION), {
        user_id: user.uid,
        type,
        amount: Number(amount),
        category,
        note: note?.trim() || '',
        date,
        created_at: serverTimestamp(),
      })
    },
    [user],
  )

  const removeTransaction = useCallback(async (id) => {
    await deleteDoc(doc(db, COLLECTION, id))
  }, [])

  return { items, loading, error, addTransaction, removeTransaction }
}
