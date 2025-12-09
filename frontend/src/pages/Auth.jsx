import React, {useState} from 'react'
import api from '../api'

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({
    email: '',
    password: '',
    name: '',
    role: 'user'
  })
  const [msg, setMsg] = useState('')

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', {
          email: form.email,
          password: form.password
        })
        setMsg('Logged in successfully')
      } else {
        const res = await api.post('/auth/signup', {
          email: form.email,
          password: form.password,
          name: form.name,
          role: form.role
        })
        setMsg('Signed up successfully — check email to verify')
      }
    } catch (err) {
      setMsg(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-lg mt-32
                    border border-primary-200 animate-fadeIn">

      <h3 className="text-2xl font-bold text-primary-700 mb-5 text-center">
        {isLogin ? "Login" : "Create Your Account"}
      </h3>

      {msg && (
        <div className="mb-4 text-sm text-center bg-primary-100 text-primary-700 py-2 rounded-lg shadow-sm animate-fadeIn">
          {msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name Field (Signup Only) */}
        {!isLogin && (
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary-400 transition-all duration-300"
          />
        )}

        {/* Role Dropdown (Signup Only) */}
        {!isLogin && (
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary-400 transition-all duration-300 bg-white"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        )}

        {/* Email Input */}
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary-400 transition-all duration-300"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-primary-400 transition-all duration-300"
        />

        {/* Buttons */}
        <div className="flex items-center justify-between mt-4">

          <button
            className="px-6 py-2.5 rounded-xl text-white font-semibold bg-gradient-to-r
                       from-indigo-500 via-purple-500 to-pink-500 shadow-md
                       hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin)
              setMsg("")
            }}
            className="text-sm text-primary-600 hover:text-primary-800 hover:underline
                       transition-all duration-300 animate-fadeIn"
          >
            {isLogin ? "Create account" : "Have an account? Login"}
          </button>
        </div>
      </form>
    </div>
  )
}
