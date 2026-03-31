import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../api'
import { clearToken, setToken } from '../auth'

export default function Auth() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = useMemo(() => searchParams.get('redirect') || '/', [searchParams])

  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      clearToken()
      if (mode === 'signup') {
        await api.post('/signup', { name, email, password })
        const loginRes = await api.post('/login', { email, password })
        setToken(loginRes.data.token)
      } else {
        const res = await api.post('/login', { email, password })
        setToken(res.data.token)
      }

      navigate(redirect)
    } catch (err) {
      const msg = err?.response?.data?.error
      setError(msg || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container authContainer">
      <div className="pageHeader">
        <div>
          <h1>{mode === 'login' ? 'Login' : 'Sign up'}</h1>
          <p className="muted">Use your email and password to book hotels.</p>
        </div>
      </div>

      <section className="authCard">
        <div className="segmented">
          <button
            type="button"
            className={`segBtn ${mode === 'login' ? 'segActive' : ''}`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`segBtn ${mode === 'signup' ? 'segActive' : ''}`}
            onClick={() => setMode('signup')}
          >
            Sign up
          </button>
        </div>

        <form className="form" onSubmit={onSubmit}>
          {mode === 'signup' && (
            <div className="field">
              <label className="label">Name</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}

          <div className="field">
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error ? <div className="error">{error}</div> : null}

          <button className="btn btnPrimary btnWide" type="submit" disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>
      </section>
    </div>
  )
}

