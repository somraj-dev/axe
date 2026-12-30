import { zodResolver } from '@hookform/resolvers/zod'
import { Info } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Navigate, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuthStore } from '../../store/authStore'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

const registerSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Enter a valid 10-digit phone number'),
})

type LoginFormValues = z.infer<typeof loginSchema>
type RegisterFormValues = z.infer<typeof registerSchema>

export function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const user = useAuthStore((s) => s.user)
  const demoLogin = useAuthStore((s) => s.demoLogin)
  const demoRegister = useAuthStore((s) => s.demoRegister)
  const navigate = useNavigate()

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '' },
  })

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', phone: '' },
  })

  if (user) {
    return <Navigate to="/profile" replace />
  }

  function onLoginSubmit(values: LoginFormValues) {
    demoLogin(values.email)
    toast.success('Signed in to demo account')
    navigate('/profile')
  }

  function onRegisterSubmit(values: RegisterFormValues) {
    demoRegister(values)
    toast.success('Demo account created!')
    navigate('/profile')
  }

  return (
    <div className="min-h-[75vh] bg-[#fff5f7] px-4 py-12 flex items-center justify-center">
      <div className="w-full max-w-[440px] rounded-lg bg-white border border-[#eaeaec] shadow-sm overflow-hidden">
        {/* Top banner */}
        <div className="bg-gradient-to-r from-[#282c3f] to-[#ff3f6c] p-6 text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">
            AXE COMPANY
          </p>
          <h1 className="text-[22px] font-extrabold mt-1">
            {mode === 'login' ? 'Welcome Back' : 'Create Demo Account'}
          </h1>
          <p className="text-[13px] text-white/85 mt-1">
            Track orders, manage addresses &amp; sync your shopping bag.
          </p>
        </div>

        <div className="p-6">
          {/* Demo Auth Notice */}
          <div className="mb-5 flex items-start gap-2.5 rounded-md bg-[#f5f5f6] border border-[#eaeaec] p-3 text-[12px] text-[#535766]">
            <Info className="h-4 w-4 text-[#ff3f6c] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#282c3f]">Simulated Authentication:</strong> This demo runs
              locally in your browser. No passwords are requested or stored.
            </span>
          </div>

          {/* Mode Tabs */}
          <div className="grid grid-cols-2 rounded-md bg-[#f5f5f6] p-1 mb-5">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded py-2 text-[13px] font-bold transition-colors ${
                mode === 'login' ? 'bg-white text-[#ff3f6c] shadow-xs' : 'text-[#535766]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded py-2 text-[13px] font-bold transition-colors ${
                mode === 'register' ? 'bg-white text-[#ff3f6c] shadow-xs' : 'text-[#535766]'
              }`}
            >
              Register
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
              <div>
                <label className="block text-[12.5px] font-bold text-[#282c3f] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...loginForm.register('email')}
                  className="w-full rounded border border-[#d4d5d9] px-3.5 py-2.5 text-[14px] focus:border-[#ff3f6c] focus:outline-none"
                />
                {loginForm.formState.errors.email && (
                  <p className="mt-1 text-[12px] text-red-600">
                    {loginForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded bg-[#ff3f6c] py-3 text-[13.5px] font-extrabold uppercase tracking-wider text-white hover:bg-[#e5325d] transition-colors"
              >
                Continue (Demo Sign In)
              </button>
              <button
                type="button"
                onClick={() => {
                  demoLogin('aarav.sharma@axecompany.demo', 'Aarav Sharma')
                  toast.success('Signed in as demo shopper')
                  navigate('/profile')
                }}
                className="w-full rounded border border-[#d4d5d9] py-2.5 text-[12.5px] font-bold text-[#282c3f] hover:border-[#282c3f]"
              >
                Quick Demo Sign In (Aarav Sharma)
              </button>
            </form>
          ) : (
            <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
              <div>
                <label className="block text-[12.5px] font-bold text-[#282c3f] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Aarav Sharma"
                  {...registerForm.register('fullName')}
                  className="w-full rounded border border-[#d4d5d9] px-3.5 py-2.5 text-[14px] focus:border-[#ff3f6c] focus:outline-none"
                />
                {registerForm.formState.errors.fullName && (
                  <p className="mt-1 text-[12px] text-red-600">
                    {registerForm.formState.errors.fullName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[12.5px] font-bold text-[#282c3f] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...registerForm.register('email')}
                  className="w-full rounded border border-[#d4d5d9] px-3.5 py-2.5 text-[14px] focus:border-[#ff3f6c] focus:outline-none"
                />
                {registerForm.formState.errors.email && (
                  <p className="mt-1 text-[12px] text-red-600">
                    {registerForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[12.5px] font-bold text-[#282c3f] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="9876543210"
                  {...registerForm.register('phone')}
                  className="w-full rounded border border-[#d4d5d9] px-3.5 py-2.5 text-[14px] focus:border-[#ff3f6c] focus:outline-none"
                />
                {registerForm.formState.errors.phone && (
                  <p className="mt-1 text-[12px] text-red-600">
                    {registerForm.formState.errors.phone.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded bg-[#ff3f6c] py-3 text-[13.5px] font-extrabold uppercase tracking-wider text-white hover:bg-[#e5325d] transition-colors"
              >
                Create Demo Account
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
