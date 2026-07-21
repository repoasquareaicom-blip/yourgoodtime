import { useState } from "react";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  dob: "",
  birthTime: "",
  birthPlace: ""
};

export default function SignupForm({ onSubmitProfile }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const missing = Object.entries(form).find(([, value]) => !String(value).trim());
    if (missing) {
      setError("Please complete all details to create your account.");
      return;
    }
    setError("");
    onSubmitProfile({ ...form, status: "preparing", countdownMinutes: 18 });
  };

  return (
    <section id="start" className="signup-section">
      <div className="signup-shell">
        <div className="signup-copy">
          <span className="mini-label">Create your private account</span>
          <h2>Begin with your past reading.</h2>
          <p>
            Share the details you were born with. Your account will be created first, then your past reading status will appear in your dashboard.
          </p>
          <div className="form-assurance">
            <span><ShieldCheck size={18} /> Private account</span>
            <span><MapPin size={18} /> Birth place based reading</span>
          </div>
        </div>

        <form className="registration-card" onSubmit={submit}>
          <div className="form-top-glow" />
          <h3>See My Past</h3>
          <p className="form-intro">Complete the details below to continue.</p>

          <label>
            Full name
            <input name="name" value={form.name} onChange={update} placeholder="Enter your full name" />
          </label>

          <div className="two-column">
            <label>
              Phone number
              <input name="phone" value={form.phone} onChange={update} placeholder="Mobile number" inputMode="tel" />
            </label>
            <label>
              Email address
              <input name="email" value={form.email} onChange={update} placeholder="Email address" type="email" />
            </label>
          </div>

          <div className="two-column">
            <label>
              Date of birth
              <input name="dob" value={form.dob} onChange={update} type="date" />
            </label>
            <label>
              Time of birth
              <input name="birthTime" value={form.birthTime} onChange={update} type="time" />
            </label>
          </div>

          <label>
            Place of birth
            <input name="birthPlace" value={form.birthPlace} onChange={update} placeholder="Example: Chennai, Tamil Nadu" />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="submit-button" type="submit">
            Create Account & Continue <ArrowRight size={18} />
          </button>
          <p className="privacy-note">Your contact details are used for login and account access.</p>
        </form>
      </div>
    </section>
  );
}
