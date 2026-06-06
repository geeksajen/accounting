import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { AuthShell } from './Login'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErr('')
    if (password.length < 6) {
      setErr('密碼至少需要 6 個字元')
      return
    }
    setBusy(true)
    try {
      await register(email, password, name)
      navigate('/', { replace: true })
    } catch (e2) {
      setErr(
        e2.code === 'auth/email-already-in-use'
          ? '此 Email 已被註冊'
          : '註冊失敗，請檢查資料',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell title="建立帳號">
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          required
          placeholder="暱稱"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        <input
          type="password"
          required
          placeholder="密碼（至少 6 字元）"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        {err && <p className="text-sm text-rose-600">{err}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
        >
          註冊
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        已經有帳號？{' '}
        <Link to="/login" className="font-semibold text-brand-600">
          登入
        </Link>
      </p>
    </AuthShell>
  )
}
