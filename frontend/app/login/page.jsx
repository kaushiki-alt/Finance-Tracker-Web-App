"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const API_BASE_URL = 'http://localhost:5000/api'

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isRememberChecked, setIsRememberChecked] = useState(false)

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      {
        console.log(data);
      }

      if (response.ok) {
        const token = data.access_token
        const storage = isRememberChecked ? localStorage : sessionStorage;
        storage.setItem("access_token", token);
        router.push('/Dashboard');
      } else {
        setError(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Network Error:', err);
      setError('Network error. Please try again.');
    }

    setEmail('')
    setPassword('')
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-bg-secondary'>
      <div className="container flex flex-col bg-bg-card mx-auto w-full max-w-[500px] px-8 py-12 gap-6 rounded-[12px] shadow-lg">

        {/* Header Section */}
        <div className="text-center space-y-3">
          <h2 className='text-4xl font-bold text-text-primary'>Sign in</h2>
          <span className='text-lg font-normal text-text-secondary'>Welcome back! Please enter your details</span>
        </div>

        {/* Error/Success Messages */}
        {error && (
          <div className="w-full p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}
        {success && (
          <div className="w-full p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="text-green-400 text-sm">{success}</p>
          </div>
        )}

        {/* Form Section */}
        <div className="w-full">
          <form onSubmit={handleSubmit} className='space-y-6'>

            {/* Username or Email Input */}
            <div className='space-y-2'>
              <label htmlFor="login-identifier" className="sr-only">Username or Email Address</label>
              <input
                type="text"
                id="login-identifier"
                name='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
                placeholder='Username or Email Address'
                className='border border-border-fields bg-bg-secondary w-full h-[56px] text-text-secondary pl-6 focus:bg-gray2 focus:border-border-fields focus:outline-none rounded-[10px] transition-all duration-200'
              />
            </div>

            {/* Password Input */}
            <div className='space-y-2'>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder='Password'
                className='border border-border-fields bg-bg-secondary w-full h-[56px] text-text-secondary pl-6 focus:bg-gray2 focus:border-border-fields focus:outline-none rounded-[10px] transition-all duration-200'
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <input
                    type="checkbox"
                    id="remember"
                    className="sr-only"
                    checked={isRememberChecked}
                    onChange={(e) => setIsRememberChecked(e.target.checked)}
                  />
                  <label
                    htmlFor="remember"
                    className={`flex items-center justify-center w-6 h-6 border-2 border-cta-primary rounded-md cursor-pointer transition-all duration-200 hover:border-cta-primary/80 hover:bg-cta-primary/10 ${isRememberChecked ? 'bg-cta-primary border-cta-primary' : 'bg-transparent'
                      }`}
                  >
                    <div className={`w-4 h-4 text-gray4 flex items-center justify-center transition-opacity duration-200 ${isRememberChecked ? 'opacity-100' : 'opacity-0'
                      }`}>
                      ✓
                    </div>
                  </label>
                </div>
                <label htmlFor="remember" className="text-gray4 cursor-pointer select-none text-sm">
                  Remember me
                </label>
              </div>
              <Link href="/forgot-password" className="text-cta-primary hover:underline text-sm">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <div className='pt-2'>
              <button
                type='submit'
                className='bg-cta-primary text-gray1 w-full font-bold h-[56px] text-lg rounded-[10px] transition-all duration-200 hover:opacity-90'
              >
                Sign in
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center py-4">
              <div className="flex-grow border-t border-border-subtle"></div>
              <span className="flex-shrink mx-4 text-text-primary text-sm font-medium">or continue with</span>
              <div className="flex-grow border-t border-border-subtle"></div>
            </div>

            {/* Social Login Buttons */}
            <div className="flex justify-between items-center gap-4 pb-4">
              <Link
                href="#"
                className="flex-1 rounded-[10px] border-cta-primary border px-4 py-3 text-cta-primary no-underline cursor-pointer text-center font-semibold text-base transition-all duration-200 hover:bg-cta-primary hover:text-border-subtle"
              >
                Google
              </Link>
              <Link
                href="#"
                className="flex-1 rounded-[10px] border-cta-primary border px-4 py-3 text-cta-primary no-underline cursor-pointer text-center font-semibold text-base transition-all duration-200 hover:bg-cta-primary hover:text-border-subtle"
              >
                Facebook
              </Link>
            </div>

            {/* Register Link */}
            <div className="text-center pt-6">
              <span className="text-text-secondary text-sm">
                Don't have an account?{' '}
                <Link href="/Register" className="text-cta-primary hover:underline font-medium">
                  Sign up
                </Link>
              </span>
            </div>

          </form>
        </div>

      </div>
    </div>
  )
}

export default LoginForm
