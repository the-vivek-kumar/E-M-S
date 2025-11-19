import React, { useState } from 'react'

export default function Login({ handleLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail('')
    setPassword('')
  }

  return (
    <div className="bg-black h-screen w-screen flex items-center justify-center p-4">
      <div className="w-[90%] max-w-sm sm:max-w-md border-2 border-green-600 px-6 py-8 sm:px-10 sm:py-12 rounded-3xl">
        <form onSubmit={submitHandler} className="flex flex-col items-stretch gap-6 sm:gap-8">

          <h1 className="text-green-700 text-2xl sm:text-3xl font-bold text-center">Login Now</h1>

          {/* Email */}
          <label htmlFor="email" className="sr-only">Email</label>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Enter Email"
            className="w-full border-2 border-green-600 placeholder:text-gray-400 outline-none text-lg sm:text-2xl rounded-2xl px-4 py-3 sm:px-6 sm:py-4 text-white bg-transparent focus:ring-2 focus:ring-green-600"
            aria-label="email"
          />

          {/* Password with toggle */}
          <div className="relative">
            <label htmlFor="password" className="sr-only">Password</label>
            <input
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter Password"
              className="w-full border-2 border-green-600 placeholder:text-gray-400 outline-none text-lg sm:text-2xl rounded-2xl px-4 py-3 sm:px-6 sm:py-4 text-white bg-transparent focus:ring-2 focus:ring-green-600"
              aria-label="password"
            />

            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm sm:text-base opacity-80"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button
            type="submit"
            className="bg-green-600 px-5 py-3 sm:py-4 rounded-2xl font-bold text-white w-full active:scale-95 text-lg sm:text-xl"
          >
            Log in
          </button>

        </form>
      </div>
    </div>
  )
}
