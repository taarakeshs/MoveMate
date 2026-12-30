import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'

function LoginForm({ role }) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {

    event.preventDefault()

    setMessage(
      `${role} form submitted. Authentication is not connected yet.`
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>

        <label
          htmlFor="email"
          className="block text-sm font-medium mb-2"
        >
          Email address
        </label>

        <div className="flex items-center gap-3 border border-slate-300 rounded-xl px-4 bg-white">

          <Mail size={20} className="text-slate-400" />

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full py-3 outline-none"
            required
          />

        </div>

      </div>

      <div>

        <label
          htmlFor="password"
          className="block text-sm font-medium mb-2"
        >
          Password
        </label>

        <div className="flex items-center gap-3 border border-slate-300 rounded-xl px-4 bg-white">

          <Lock size={20} className="text-slate-400" />

          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full py-3 outline-none"
            required
          />

          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)}
            className="text-slate-400 cursor-pointer"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>

        </div>

      </div>

      <button
        type="submit"
        className="w-full bg-[#50795C] text-white py-3 rounded-xl hover:bg-[#34553D] transition-colors cursor-pointer"
      >
        Sign In
      </button>

      {message && (
        <p role="status" className="text-sm text-[#50795C]">
          {message}
        </p>
      )}

    </form>
  )
}

export default LoginForm
