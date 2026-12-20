import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { LockKeyhole } from 'lucide-react'
import PageLoader from '../../components/common/PageLoader'
import { Spinner } from '../../components/admin/AdminUi'
import { Field, btnPrimary, inputClass } from '../../components/admin/FormFields'
import { useAuth } from '../../context/AuthContext'
import { getErrorMessage } from '../../utils/adminForm'

export default function Login() {
  const { login, status } = useAuth()
  const location = useLocation()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({ defaultValues: { email: '', password: '' } })

  const from = location.state?.from?.pathname ?? '/admin'

  if (status === 'checking') return <PageLoader />
  if (status === 'authed') return <Navigate to={from} replace />

  const onSubmit = async ({ email, password }) => {
    setError('')
    try {
      await login(email, password)
    } catch (err) {
      setError(err.response?.status === 422 ? 'Incorrect email or password.' : getErrorMessage(err))
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4 dark:bg-slate-950">
      <title>Sign in | Admin</title>

      <div className="glass w-full max-w-sm rounded-2xl p-8">
        <div className="mb-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
            <LockKeyhole size={22} />
          </span>
          <h1 className="mt-4 text-xl font-bold">Admin sign in</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Field id="email" label="Email">
            <input id="email" type="email" autoComplete="username" required className={inputClass} {...register('email')} />
          </Field>
          <Field id="password" label="Password">
            <input id="password" type="password" autoComplete="current-password" required className={inputClass} {...register('password')} />
          </Field>

          {error && (
            <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <button type="submit" disabled={isSubmitting} className={`${btnPrimary} w-full`}>
            {isSubmitting && <Spinner />}
            Sign in
          </button>
        </form>

        <Link to="/" className="mt-6 block text-center text-sm text-slate-500 hover:text-emerald-500">
          ← Back to site
        </Link>
      </div>
    </main>
  )
}