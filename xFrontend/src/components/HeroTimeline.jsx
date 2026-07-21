import { useEffect, useState } from 'react';

const initialForm = {
  fullName: '',
  dateOfBirth: '',
  timeOfBirth: '',
  placeOfBirth: '',
  email: '',
  phone: '',
  latitude: '',
  longitude: ''
};

const placeSuggestions = [
  'Chennai, Tamil Nadu, India',
  'Coimbatore, Tamil Nadu, India',
  'Madurai, Tamil Nadu, India',
  'Bengaluru, Karnataka, India',
  'Hyderabad, Telangana, India',
  'Mumbai, Maharashtra, India',
  'Delhi, India',
  'Singapore',
  'Dubai, United Arab Emirates'
];

function scrollToSignup() {
  document.querySelector('#signup-modal-title')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

export default function HeroTimeline({ onAccountReady }) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [locationStatus, setLocationStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [accountCreated, setAccountCreated] = useState(false);
  const [modalStep, setModalStep] = useState('contact');

  const matchingPlaces = placeSuggestions.filter((place) =>
    place.toLowerCase().includes(form.placeOfBirth.toLowerCase())
  );

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  }

  function useCurrentLocation() {
    setLocationStatus('Requesting location...');

    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not available in this browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((current) => ({
          ...current,
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6)
        }));
        setLocationStatus('Location added.');
      },
      () => setLocationStatus('Location permission was not granted. You can type it manually.')
    );
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setModalStep('birth');
  }

  function handleBirthSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setModalStep('otp');
    setOtpSent(true);
    setSubmitted(true);
  }

  function verifyOtp() {
    if (otp.trim().length < 4) {
      return;
    }
    setAccountCreated(true);
    setModalStep('account');
  }

  function openSignup() {
    setModalOpen(true);
    setSubmitted(false);
    setOtpSent(false);
    setAccountCreated(false);
    setModalStep('contact');
    setOtp('');
    setTimeout(scrollToSignup, 50);
  }

  function closeSignup() {
    setModalOpen(false);
  }

  function goToAccount() {
    closeSignup();
    onAccountReady?.(form);
  }

  useEffect(() => {
    window.addEventListener('open-signup-modal', openSignup);
    return () => window.removeEventListener('open-signup-modal', openSignup);
  });

  return (
    <section className="challenge-page" id="life-timeline">
      <div className="astro-bg" aria-hidden="true">
        <span className="glow glow-orange" />
        <span className="glow glow-blue" />
        <span className="glow glow-mixed" />
        <span className="light-sweep sweep-one" />
        <span className="light-sweep sweep-two" />
        <span className="planet planet-orange" />
        <span className="planet planet-blue" />
        <span className="moon moon-one" />
        <span className="moon moon-two" />
      </div>

      <div className="challenge-copy">
        <p className="eyebrow">Your Good Time challenge</p>
        <h1>
          I Challenge You.
          <span className="title-rotator" aria-label="I can tell your past years">
            <span>I can tell your past years.</span>
            <span>I can sense your turning points.</span>
            <span>I can show your hidden phases.</span>
            <span>I can read your last 10 years.</span>
          </span>
        </h1>
        <p className="hero-subtext">
          Not a normal astrology page. Enter your birth details and check whether your last 10 years
          feel real.
        </p>
        <div className="challenge-question">
          <span className="free-kicker">Absolutely free</span>
          <strong>Ready to test your past 10 years?</strong>
          <span>No card details required. Just your birth details.</span>
        </div>
        <div className="hero-cta-group">
          <button className="primary-btn hero-bottom-cta" onClick={openSignup}>Check My Past Years</button>
        </div>
      </div>

      {modalOpen && (
        <div className="signup-overlay" role="presentation">
          <div className="signup-modal" role="dialog" aria-modal="true" aria-labelledby="signup-modal-title">
            <button className="modal-close" type="button" onClick={closeSignup} aria-label="Close signup">x</button>

            {!accountCreated ? (
              <>
                <div className="form-title">
                  <p className="eyebrow">Start free</p>
                  <h2 id="signup-modal-title">Reveal My Past Check</h2>
                  <span>
                    A private account is needed so you can login again and access your past
                    prediction videos anytime.
                  </span>
                </div>

                <div className="step-dots" aria-label="Signup progress">
                  <span className={modalStep === 'contact' ? 'active' : ''}>1</span>
                  <span className={modalStep === 'birth' ? 'active' : ''}>2</span>
                  <span className={modalStep === 'otp' ? 'active' : ''}>3</span>
                </div>

                {modalStep === 'contact' && (
                  <form className="quick-signup modal-step step-enter" onSubmit={handleContactSubmit}>
                    <label>
                      Email ID
                      <input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" />
                    </label>
                    <label>
                      Phone Number
                      <input name="phone" type="tel" value={form.phone} onChange={updateField} required autoComplete="tel" />
                    </label>
                    <p className="why-note">
                      We collect your email and phone number so you can login securely and access
                      your account details and past prediction videos later.
                    </p>
                    <div className="form-actions single-action">
                      <button className="primary-btn" type="submit">Continue Free</button>
                    </div>
                  </form>
                )}

                {modalStep === 'birth' && (
                  <form className="quick-signup modal-step step-enter" onSubmit={handleBirthSubmit}>
                    <label>
                      Full Name
                      <input name="fullName" value={form.fullName} onChange={updateField} required autoComplete="name" />
                    </label>
                    <label>
                      Date of Birth
                      <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={updateField} required />
                    </label>
                    <label>
                      Time of Birth
                      <input name="timeOfBirth" type="time" value={form.timeOfBirth} onChange={updateField} required />
                    </label>
                    <label className="place-field">
                      Place of Birth
                      <input
                        name="placeOfBirth"
                        value={form.placeOfBirth}
                        onChange={updateField}
                        required
                        autoComplete="off"
                        placeholder="Search city or country"
                      />
                      {form.placeOfBirth && matchingPlaces.length > 0 && (
                        <div className="place-suggestions">
                          {matchingPlaces.slice(0, 4).map((place) => (
                            <button
                              type="button"
                              key={place}
                              onClick={() => setForm((current) => ({ ...current, placeOfBirth: place }))}
                            >
                              {place}
                            </button>
                          ))}
                        </div>
                      )}
                    </label>

                    <div className="form-actions">
                      <button className="secondary-btn" type="button" onClick={useCurrentLocation}>Use Current Location</button>
                      <button className="primary-btn" type="submit">Send Email OTP</button>
                    </div>
                    {locationStatus && <p className="form-note">{locationStatus}</p>}
                  </form>
                )}

                {modalStep === 'otp' && otpSent && (
                  <div className="otp-panel modal-step step-enter">
                    <p>An OTP has been sent to {form.email}. Phone OTP can be enabled later.</p>
                    <div className="otp-row">
                      <input value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="Enter email OTP" inputMode="numeric" />
                      <button className="primary-btn" type="button" onClick={verifyOtp}>Verify Email</button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="account-created">
                <p className="eyebrow">Account created</p>
                <h2>Welcome to My Account</h2>
                <p>Your past-year check is being prepared in your private account.</p>
                <button className="primary-btn" type="button" onClick={goToAccount}>Go To My Account</button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
