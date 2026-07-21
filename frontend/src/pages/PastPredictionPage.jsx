import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import templeImage from '../assets/temple-transparent.png'
import ygtCircle from '../assets/ygt_circle.png'
import './PastPredictionPage.css'

const emptyOtp = ['', '', '', '']
const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

const placeSuggestions = [
  'Chennai, Tamil Nadu, India',
  'Coimbatore, Tamil Nadu, India',
  'Madurai, Tamil Nadu, India',
  'Bengaluru, Karnataka, India',
  'Hyderabad, Telangana, India',
  'Mumbai, Maharashtra, India',
  'Delhi, India',
  'Singapore',
  'Dubai, United Arab Emirates',
  'Kuala Lumpur, Malaysia',
]

function toTitleCase(value) {
  return value
    .toLowerCase()
    .replace(/(^|\s)\S/g, (letter) => letter.toUpperCase())
}

function PastPredictionPage({ forceModal = false, onClose }) {
  const navigate = useNavigate()
  const location = useLocation()
  const otpRefs = useRef([])
  const isModal = forceModal || Boolean(location.state?.backgroundLocation)
  const [step, setStep] = useState('birth')
  const [fullName, setFullName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [timeOfBirth, setTimeOfBirth] = useState('')
  const [placeOfBirth, setPlaceOfBirth] = useState('')
  const [marriageStatus, setMarriageStatus] = useState('')
  const [email, setEmail] = useState(window.localStorage.getItem('ygt-user-email') || '')
  const [otp, setOtp] = useState(emptyOtp)
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState(Number(window.localStorage.getItem('ygt-past-request-id') || 0))
  const [progress, setProgress] = useState(0)
  const [authToken, setAuthToken] = useState(window.localStorage.getItem('ygt-auth-token') || '')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const otpValue = otp.join('')

  useEffect(() => {
    if (step !== 'thanks') return undefined

    const timer = window.setTimeout(() => {
      setStep('processing')
    }, 1300)

    return () => window.clearTimeout(timer)
  }, [step])

  useEffect(() => {
    if (step !== 'processing' || !requestId || !authToken) return undefined

    let active = true

    const pollStatus = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/past-predictions/${requestId}/status`, {
          headers: {
            Authorization: `Bearer ${authToken}`,
            Accept: 'application/json',
          },
        })

        const payload = await response.json()

        if (!response.ok || !payload?.success) {
          throw new Error(payload?.message || 'Unable to get prediction status.')
        }

        if (!active) return

        const nextProgress = Number(payload.data?.progress || 0)
        setProgress(nextProgress)

        const updatedPrediction = {
          fullName,
          dateOfBirth,
          timeOfBirth,
          placeOfBirth,
          marriageStatus,
          email,
          status: payload.data?.status || 'processing',
          progress: nextProgress,
          requestedAt: payload.data?.requestedAt || new Date().toISOString(),
        }

        window.localStorage.setItem('ygt-past-prediction', JSON.stringify(updatedPrediction))

        if (payload.data?.isReady) {
          setStep('ready')
        }
      } catch (fetchError) {
        if (!active) return
        setError(fetchError.message || 'Failed to check status. Please try again.')
      }
    }

    pollStatus()
    const timer = window.setInterval(pollStatus, 2500)

    return () => {
      active = false
      window.clearInterval(timer)
    }
  }, [authToken, dateOfBirth, email, fullName, marriageStatus, placeOfBirth, requestId, step, timeOfBirth])

  const handleClose = () => {
    if (onClose) {
      onClose()
      return
    }

    if (isModal) {
      navigate(-1)
      return
    }

    navigate('/home')
  }

  const handleBirthSubmit = (event) => {
    event.preventDefault()

    if (!fullName.trim() || !dateOfBirth || !placeOfBirth.trim() || !marriageStatus) {
      setError('Please complete all mandatory birth details.')
      return
    }

    setError('')
    setStep('email')
  }

  const handleEmailSubmit = async (event) => {
    event.preventDefault()

    if (!email.trim()) {
      setError('Please enter your email ID.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE}/api/auth/otp/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email,
          name: fullName,
          mode: 'signup',
          purpose: 'past_prediction',
          payload: {
            fullName,
            dateOfBirth,
            timeOfBirth,
            placeOfBirth,
            marriageStatus,
          },
        }),
      })

      const payload = await response.json()

      if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || 'Unable to send OTP. Please try again.')
      }

      setError('')
      setStep('otp')
      window.setTimeout(() => otpRefs.current[0]?.focus(), 80)
    } catch (submitError) {
      setError(submitError.message || 'Unable to send OTP. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleOtpSubmit = async (event) => {
    event.preventDefault()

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
          mode: 'signup',
          purpose: 'past_prediction',
        }),
      })

      const payload = await response.json()

      if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || 'OTP verification failed. Please try again.')
      }

      const token = payload.data?.token || ''
      const prediction = payload.data?.pastPrediction || null
      const verifiedName = payload.data?.user?.name || fullName

      window.localStorage.setItem('ygt-auth', '1')
      window.localStorage.setItem('ygt-user-email', email)
      window.localStorage.setItem('ygt-user-name', verifiedName)
      window.localStorage.setItem('ygt-auth-token', token)

      if (prediction?.id) {
        window.localStorage.setItem('ygt-past-request-id', String(prediction.id))
        setRequestId(Number(prediction.id))
        setProgress(Number(prediction.progress || 0))
      }

      const nextPrediction = {
        fullName: verifiedName,
        dateOfBirth,
        timeOfBirth,
        placeOfBirth,
        marriageStatus,
        email,
        status: prediction?.status || 'processing',
        progress: Number(prediction?.progress || 0),
        requestedAt: new Date().toISOString(),
      }

      window.localStorage.setItem('ygt-past-prediction', JSON.stringify(nextPrediction))
      setAuthToken(token)
      setError('')
      setStep('thanks')
    } catch (verifyError) {
      setError(verifyError.message || 'OTP verification failed. Please try again.')
    } finally {
      setIsSubmitting(false)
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

  return (
    <main className={`past-modal-page ${isModal ? 'is-modal' : 'is-standalone'}`}>
      <section className="past-modal-card" role={isModal ? 'dialog' : undefined} aria-modal={isModal ? 'true' : undefined} aria-label="Get Past Prediction">
        <img src={templeImage} alt="" className="past-modal-temple" />

        {step === 'birth' ? (
          <>
            <h1>Get Past Prediction</h1>
            <p>Share your birth details so we can prepare your personalized past video.</p>

            <form className="past-form" onSubmit={handleBirthSubmit}>
              <label>
                <span className="past-label-text">Full name <span className="past-required-star">*</span></span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(toTitleCase(event.target.value))}
                  placeholder="Full Name"
                  autoComplete="name"
                  required
                />
              </label>

              <div className="past-birth-row">
                <label>
                  <span className="past-label-text">Date of birth <span className="past-required-star">*</span></span>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(event) => setDateOfBirth(event.target.value)}
                    required
                  />
                </label>

                <label>
                  Time of birth
                  <span className="past-field-caption">hh:mm AM/PM</span>
                  <input
                    type="time"
                    value={timeOfBirth}
                    onChange={(event) => setTimeOfBirth(event.target.value)}
                  />
                </label>
              </div>

              <label>
                <span className="past-label-text">Marriage status <span className="past-required-star">*</span></span>
                <select
                  value={marriageStatus}
                  onChange={(event) => setMarriageStatus(event.target.value)}
                  required
                >
                  <option value="">Select status</option>
                  <option value="married">Married</option>
                  <option value="unmarried">Un married</option>
                </select>
              </label>

              <label>
                <span className="past-label-text">Place of birth <span className="past-required-star">*</span></span>
                <input
                  type="text"
                  list="birth-place-options"
                  value={placeOfBirth}
                  onChange={(event) => setPlaceOfBirth(event.target.value)}
                  placeholder="Select exact birth address"
                  autoComplete="off"
                  required
                />
                <datalist id="birth-place-options">
                  {placeSuggestions.map((place) => (
                    <option key={place} value={place} />
                  ))}
                </datalist>
              </label>

              {error ? <p className="past-error">{error}</p> : null}

              <button type="submit" className="past-submit" disabled={isSubmitting}>Proceed</button>
            </form>
          </>
        ) : null}

        {step === 'email' ? (
          <>
            <h1>Email Verification</h1>
            <p>
              We need your email ID to send the OTP, create your login, and notify you when your
              past video is ready.
            </p>

            <form className="past-form" onSubmit={handleEmailSubmit}>
              <label>
                <span className="past-label-text">Email ID <span className="past-required-star">*</span></span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <p className="past-note">
                After OTP verification, you will be logged in with this email.
              </p>

              <button type="submit" className="past-submit" disabled={isSubmitting}>Send OTP</button>
            </form>
          </>
        ) : null}

        {step === 'otp' ? (
          <>
            <h1>Enter OTP</h1>
            <p>We sent a 4 digit OTP to {email}. Verifying it will log you in automatically.</p>

            <form className="past-form" onSubmit={handleOtpSubmit}>
              <div className="past-otp-boxes">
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

              {error ? <p className="past-error">{error}</p> : null}

              <button type="submit" className="past-submit" disabled={isSubmitting}>Submit</button>
            </form>
          </>
        ) : null}

        {step === 'thanks' ? (
          <div className="past-message" role="status">
            <img src={ygtCircle} alt="" />
            <h1>Thank you</h1>
            <p>Your details have been submitted successfully.</p>
          </div>
        ) : null}

        {step === 'processing' ? (
          <div className="past-message is-final" role="status">
            <img src={ygtCircle} alt="" />
            <h1>Your past video is being prepared</h1>
            <p>
              Sit back. We are processing your API request now.
            </p>

            <div className="past-processing-bar" aria-label="Prediction generation progress">
              <span style={{ width: `${Math.max(0, Math.min(100, progress))}%` }}></span>
            </div>

            <p className="past-note">{Math.max(0, Math.min(100, progress))}% completed</p>

            {error ? <p className="past-error">{error}</p> : null}
          </div>
        ) : null}

        {step === 'ready' ? (
          <div className="past-message is-final" role="status">
            <img src={ygtCircle} alt="" />
            <h1>Your past prediction is ready</h1>
            <p>You can now continue to your dashboard and view the latest status.</p>
            <button type="button" className="past-submit" onClick={() => navigate('/account')}>Go to Dashboard</button>
          </div>
        ) : null}

        {step !== 'ready' ? (
          <button type="button" className="past-close-link" onClick={handleClose}>Close</button>
        ) : null}
      </section>
    </main>
  )
}

export default PastPredictionPage
