"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const API_BASE_URL = 'http://localhost:5000/api'

const RegisterForm = () => {
  const [step, setStep] = useState(1);
  const [balance, setBalance] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isChecked, setIsChecked] = useState(false)

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (step === 1) {
      // Move to next step
      setStep(2);
      return;
    }
    
    // Step 2 - Submit the form
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password, balance }),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        setSuccess('Registration successful! Redirecting to login...');
        setTimeout(() => {
          router.push('/login')
        }, 2000);
      } else {
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('Network Error:', err);
    }
    setUsername('')
    setEmail('')
    setPassword('')
    setBalance('')
  }

  const handleBack = (e) => {
    e.preventDefault();
    setStep(1);
  };

  return (
    <div className='min-h-screen flex items-center justify-center nunito-font bg-bg-secondary'>
      <div className="container flex flex-col bg-bg-card mx-auto w-full max-w-[500px] px-8 py-12 gap-6 rounded-[12px] shadow-lg">

        {/* Header Section */}
        <div className="text-center space-y-3">
          <h2 className='text-4xl font-bold text-text-primary'>
            {step === 1 ? 'Sign up' : 'Initial Balance'}
          </h2>
          <span className='text-lg font-normal text-text-secondary'>
            {step === 1 ? 'Create Account to get started' : 'Set your starting balance'}
          </span>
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

            {/* Step 1 Fields */}
            {step === 1 && (
              <>
                {/* Username Input */}
                <div className='space-y-2'>
                  <input
                    type="text"
                    name='username'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder='Username'
                    className='border border-border-fields bg-bg-secondary w-full h-[56px] text-text-secondary pl-6 focus:bg-gray2 focus:border-border-fields focus:outline-none rounded-[10px] transition-all duration-200'
                  />
                </div>

                {/* Email Input */}
                <div className='space-y-2'>
                  <input
                    type="text"
                    name='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder='Email Address'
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

                {/* Terms Checkbox */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <input
                      type="checkbox"
                      id="terms"
                      className="sr-only"
                      checked={isChecked}
                      onChange={(e) => setIsChecked(e.target.checked)}
                      required
                    />
                    <label
                      htmlFor="terms"
                      className={`flex items-center justify-center w-6 h-6 border-2 border-cta-primary rounded-md cursor-pointer transition-all duration-200 hover:border-cta-primary/80 hover:bg-cta-primary/10 ${isChecked ? 'bg-cta-primary border-cta-primary' : 'bg-transparent'
                        }`}
                    >
                      <div className={`w-4 h-4 text-gray4 flex items-center justify-center transition-opacity duration-200 ${isChecked ? 'opacity-100' : 'opacity-0'
                        }`}>
                        ✓
                      </div>
                    </label>
                  </div>
                  <label htmlFor="terms" className="text-gray4 cursor-pointer select-none text-sm leading-relaxed">
                    I agree to the <span className="text-cta-primary hover:underline">Terms &amp; Conditions</span>
                  </label>
                </div>
              </>
            )}

            {/* Step 2 Fields */}
            {step === 2 && (
              <>
                {/* Balance Input */}
                <div className='space-y-2'>
                  <input
                    type="number"
                    name="balance"
                    placeholder="Enter initial balance"
                    value={balance}
                    onChange={(e) => setBalance(e.target.value)}
                    className="border border-border-fields bg-bg-secondary w-full h-[56px] text-text-secondary pl-6 focus:bg-gray2 focus:border-border-fields focus:outline-none rounded-[10px] transition-all duration-200"
                  />
                </div>
              </>
            )}

            {/* Submit Button */}
            <div className='pt-2'>
              <button
                type='submit'
                className='bg-cta-primary text-gray4 w-full font-bold h-[56px] text-lg rounded-[10px] transition-all duration-200 hover:opacity-90'
              >
                {step === 1 ? 'Next' : 'Create Account'}
              </button>
            </div>

            {/* Back Button for Step 2 */}
            {step === 2 && (
              <div className='pt-2'>
                <button
                  type='button'
                  onClick={handleBack}
                  className='bg-cta-secondary text-gray4 w-full font-bold h-[56px] text-lg rounded-[10px] transition-all duration-200 hover:opacity-90'
                >
                  Back
                </button>
              </div>
            )}

            {/* Step 1 Only Content */}
            {step === 1 && (
              <>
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

                {/* Login Link */}
                <div className="text-center pt-6">
                  <span className="text-text-secondary text-sm">
                    Already have an account?{' '}
                    <Link href="/login" className="text-cta-primary hover:underline font-medium">
                      Sign in
                    </Link>
                  </span>
                </div>
              </>
            )}

          </form>
        </div>

      </div>
    </div>
  )
}

export default RegisterForm
