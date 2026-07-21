import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import templeImage from '../assets/temple-transparent.png'
import ygtCircle from '../assets/ygt_circle.png'
import './LoginPage.css'

const emptyOtp = ['', '', '', '']
const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

function LoginPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const otpRefs = useRef([])
  const [authMode, setAuthMode] = useState(searchParams.get('mode') === 'signup' ? 'signup' : 'login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState(emptyOtp)
  const [step, setStep] = useState('details')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const redirectTo = searchParams.get('redirect') || '/account'
  const isModal = Boolean(location.state?.backgroundLocation)

  const otpValue = otp.join('')

  const heading = useMemo(() => {
    if (step === 'success') return 'Welcome to Your Good Time'
    if (step === 'otp') return 'Enter OTP'
    return authMode === 'signup' ? 'Create your account' : 'Login with email'
  }, [authMode, step])

  const supportingCopy = useMemo(() => {
    if (step === 'success') return 'Login successful. Taking you to My Account.'
    if (step === 'otp') return `We sent a 4 digit OTP to ${email}.`
    if (authMode === 'signup') return 'New here? Tell us your name and email to continue.'
    return 'Already registered? Enter your email to receive a secure OTP.'
  }, [authMode, step, email])

  useEffect(() => {
    if (step !== 'success') return undefined

    const timer = window.setTimeout(() => {
      window.localStorage.setItem('ygt-auth', '1')
      window.localStorage.setItem('ygt-user-email', email)
      if (name) window.localStorage.setItem('ygt-user-name', name)
      navigate(redirectTo, { replace: true })
    }, 1400)

    return () => window.clearTimeout(timer)
  }, [email, name, navigate, redirectTo, step])

  const resetAuthMode = (nextMode) => {
    setAuthMode(nextMode)
    setStep('details')
    setError('')
    setOtp(emptyOtp)
  }

  const requestOtp = async () => {
    const response = await fetch(`${API_BASE}/api/auth/otp/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        name: authMode === 'signup' ? name : undefined,
        mode: authMode,
        purpose: 'dashboard_login',
      }),
    })

    const payload = await response.json()

    if (!response.ok || !payload?.success) {
      throw new Error(payload?.message || 'Unable to send OTP. Please try again.')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (step === 'details') {
      if (authMode === 'signup' && !name.trim()) {
        setError('Please enter your name.')
        return
      }

      if (!email.trim()) return

      setIsSubmitting(true)

      try {
        await requestOtp()
        setError('')
        setStep('otp')
        window.setTimeout(() => otpRefs.current[0]?.focus(), 80)
      } catch (submitError) {
        setError(submitError.message || 'Unable to send OTP. Please try again.')
      } finally {
        setIsSubmitting(false)
      }

      return
    }

    if (step === 'otp') {
      if (otpValue.length !== 4) {
        setError('Please enter the 4 digit OTP.')
        return
      }

      setIsSubmitting(true)

      try {
        const response = await fetch(`${API_BASE}/api/auth/otp/verify`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            email,
            otp: otpValue,
            mode: authMode,
            purpose: 'dashboard_login',
          }),
        })

        const payload = await response.json()

        if (!response.ok || !payload?.success) {
          throw new Error(payload?.message || 'OTP verification failed. Please try again.')
        }

        setError('')
        window.localStorage.setItem('ygt-auth-token', payload.data?.token || '')
        window.localStorage.setItem('ygt-user-email', payload.data?.user?.email || email)
        window.localStorage.setItem('ygt-user-name', payload.data?.user?.name || name)
        setStep('success')
      } catch (verifyError) {
        setError(verifyError.message || 'OTP verification failed. Please try again.')
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const nextOtp = [...otp]
    nextOtp[index] = digit
    setOtp(nextOtp)
    setError('')

    if (digit && index < otpRefs.current.length - 1) {
      otpRefs.current[index + 1]?.focus()
    }
  }

  const handleOtpKeyDown = (index, event) => {
    if (event.key !== 'Backspace' || otp[index] || index === 0) return
    otpRefs.current[index - 1]?.focus()
  }

  const handleClose = () => {
    if (isModal) {
      navigate(-1)
      return
    }

    navigate('/home')
  }

  return (
    <main className={`auth-page ${isModal ? 'is-modal' : 'is-standalone'}`}>
      <section className="auth-card" role={isModal ? 'dialog' : undefined} aria-modal={isModal ? 'true' : undefined} aria-label="Login">
        <img src={templeImage} alt="" className="auth-temple" />

        <h1>{heading}</h1>
        <p>{supportingCopy}</p>

        <div className="auth-benefits" aria-label="Login benefits">
          <span>Private</span>
          <span>No password</span>
          <span>Fast access</span>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {step === 'details' ? (
            <>
              {authMode === 'signup' ? (
                <label>
                  <span className="auth-field-label">Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setError('')
                      setName(event.target.value)
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </label>
              ) : null}

              <label>
                <span className="auth-field-label">Email address</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setError('')
                    setEmail(event.target.value)
                  }}
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                />
              </label>
            </>
          ) : null}

          {step === 'otp' ? (
            <div className="auth-otp-wrap">
              <span>4 digit OTP</span>
              <div className="auth-otp-boxes">
                {otp.map((digit, index) => (
                  <input
                    // eslint-disable-next-line react/no-array-index-key
                    key={index}
                    ref={(element) => {
                      otpRefs.current[index] = element
                    }}
                    type="text"
                    inputMode="numeric"
                    value={digit}
                    onChange={(event) => handleOtpChange(index, event.target.value)}
                    onKeyDown={(event) => handleOtpKeyDown(index, event)}
                    aria-label={`OTP digit ${index + 1}`}
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {step === 'success' ? (
            <div className="auth-success" role="status">
              <img src={ygtCircle} alt="" />
              <strong>Verified successfully</strong>
            </div>
          ) : null}

          {error ? <p className="auth-error">{error}</p> : null}

          {step !== 'success' ? (
            <button type="submit" className="auth-submit" disabled={isSubmitting}>
              {step === 'details' ? 'Send OTP' : 'Verify OTP'}
            </button>
          ) : null}
        </form>

        {step === 'details' ? (
          <p className="auth-switch">
            {authMode === 'login' ? 'Not registered yet?' : 'Already registered?'}
            <button type="button" onClick={() => resetAuthMode(authMode === 'login' ? 'signup' : 'login')}>
              {authMode === 'login' ? 'Sign up' : 'Login'}
            </button>
          </p>
        ) : null}

        {step === 'otp' ? (
          <div className="auth-actions">
            <button type="button" className="auth-link" onClick={() => setStep('details')}>
              Change details
            </button>
            <button
              type="button"
              className="auth-link"
              onClick={async () => {
                setOtp(emptyOtp)
                setError('')

                try {
                  setIsSubmitting(true)
                  await requestOtp()
                } catch (resendError) {
                  setError(resendError.message || 'Unable to resend OTP. Please try again.')
                } finally {
                  setIsSubmitting(false)
                }
              }}
            >
              Resend OTP
            </button>
          </div>
        ) : null}

        <button type="button" className="auth-close-link" onClick={handleClose}>
          Close
        </button>
      </section>
    </main>
  )
}

export default LoginPage
