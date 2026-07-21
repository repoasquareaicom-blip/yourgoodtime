import { LocateFixed, ShieldCheck, UserRoundCheck } from 'lucide-react';
import { useState } from 'react';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  timeOfBirth: '',
  placeOfBirth: '',
  latitude: '',
  longitude: ''
};

export default function SignupPanel({ onAccountReady }) {
  const [form, setForm] = useState(initialForm);
  const [locationStatus, setLocationStatus] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function useCurrentLocation() {
    setLocationStatus('Requesting location permission...');
    if (!navigator.geolocation) {
      setLocationStatus('Location is not supported in this browser. You can enter latitude and longitude manually.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((current) => ({
          ...current,
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6)
        }));
        setLocationStatus('Location added successfully.');
      },
      () => setLocationStatus('Location permission was not granted. Please enter latitude and longitude manually.')
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    onAccountReady?.(form);
  }

  return (
    <section className="signup-section section-wrap" id="start-free">
      <div className="section-copy">
        <p className="eyebrow dark-text"><ShieldCheck size={15} /> Start with your past</p>
        <h2>Create your private life timeline.</h2>
        <p>
          We collect only the details needed to prepare your personal prediction video library.
          The first experience is your past 10 years, completely free.
        </p>
        <div className="mini-list">
          <span>No horoscope charts</span>
          <span>No kundli display</span>
          <span>Only personalized videos</span>
        </div>
      </div>

      <form className="signup-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>Full Name<input name="fullName" value={form.fullName} onChange={updateField} required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" /></label>
          <label>Phone<input name="phone" type="tel" value={form.phone} onChange={updateField} required autoComplete="tel" /></label>
          <label>Date of Birth<input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={updateField} required /></label>
          <label>Time of Birth<input name="timeOfBirth" type="time" value={form.timeOfBirth} onChange={updateField} required /></label>
          <label>Place of Birth<input name="placeOfBirth" value={form.placeOfBirth} onChange={updateField} required placeholder="City, State, Country" /></label>
          <label>Latitude<input name="latitude" value={form.latitude} onChange={updateField} required inputMode="decimal" placeholder="13.082680" /></label>
          <label>Longitude<input name="longitude" value={form.longitude} onChange={updateField} required inputMode="decimal" placeholder="80.270721" /></label>
        </div>

        <div className="form-actions">
          <button className="ghost-btn" type="button" onClick={useCurrentLocation}><LocateFixed size={18} /> Use Current Location</button>
          <button className="primary-btn" type="submit"><UserRoundCheck size={18} /> Create My Timeline</button>
        </div>
        {locationStatus && <p className="form-note">{locationStatus}</p>}
      </form>
    </section>
  );
}
