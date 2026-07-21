import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CalendarClock,
  ChevronRight,
  Clock3,
  CreditCard,
  HelpCircle,
  KeyRound,
  LogOut,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
  WalletCards,
} from "lucide-react";

const consultationOptions = [
  "Career direction",
  "Business growth",
  "Marriage / relationship",
  "Family matters",
  "Finance stability",
  "Health concern",
  "Education decision",
  "Foreign travel",
  "Property matter",
  "General life guidance",
];

export default function MyAccountPage({ account, onSignOut }) {
  const firstName = account.name?.split(" ")?.[0] || "User";
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [selectedTopics, setSelectedTopics] = useState(consultationOptions.slice(0, 3));

  const canProceedAppointment = selectedTopics.length >= 3;

  const selectedText = useMemo(() => {
    if (selectedTopics.length === 0) return "No topics selected";
    return `${selectedTopics.length} topic${selectedTopics.length > 1 ? "s" : ""} selected`;
  }, [selectedTopics.length]);

  const toggleTopic = (topic) => {
    setSelectedTopics((current) =>
      current.includes(topic)
        ? current.filter((item) => item !== topic)
        : [...current, topic]
    );
  };

  return (
    <div className="account-app">
      <header className="account-header">
        <div className="account-brand">
          <span className="brand-orb" />
          <div>
            <strong>Your Good Time</strong>
            <small>Private account dashboard</small>
          </div>
        </div>
        <div className="account-header-actions">
          <button className="outline-small"><KeyRound size={16} /> Change password</button>
          <button className="outline-small danger" onClick={onSignOut}><LogOut size={16} /> Sign out</button>
        </div>
      </header>

      <div className="dashboard-layout professional-layout">
        <aside className="left-nav professional-nav">
          <div className="profile-mini">
            <div className="avatar"><UserRound size={24} /></div>
            <strong>{firstName}</strong>
            <span>{account.email}</span>
          </div>
          <nav>
            <a className="active" href="#past"><PlayCircle size={18} /> My past</a>
            <a href="#future"><Sparkles size={18} /> Know future</a>
            <a href="#appointment"><CalendarClock size={18} /> Book appointment</a>
            <a href="#slot"><CalendarCheck size={18} /> Slot updates</a>
            <a href="#payments"><WalletCards size={18} /> Payments</a>
            <a href="#settings"><ShieldCheck size={18} /> Account details</a>
          </nav>
        </aside>

        <main className="dashboard-content professional-content">
          <section className="dashboard-hero pro-dashboard-hero refined-dashboard-hero">
            <div>
              <span className="mini-label">Welcome back</span>
              <h1>Hello {firstName}, your private reading space is ready.</h1>
              <p>
                Start with your past reading. Then choose whether you want to know your future or request a personal appointment.
              </p>
            </div>
            <div className="profile-completion pro-summary-card">
              <strong>Profile completed</strong>
              <span>Birth details saved</span>
              <em>Account active</em>
            </div>
          </section>

          <section id="past" className="primary-past-panel pro-past-panel">
            <div className="past-status-visual">
              <div className="countdown-ring">
                <span>18</span>
                <small>min</small>
              </div>
              <div className="pulse-line" />
            </div>
            <div className="past-main-copy">
              <span className="status-pill"><Clock3 size={15} /> Preparing</span>
              <h2>Your past reading is being prepared.</h2>
              <p>
                This is your primary reading area. Once it is ready, you can return here and review your past reading anytime from your account.
              </p>
              <div className="past-action-row">
                <button className="primary-action disabled-action" disabled>Preparing now</button>
                <span>You will be notified inside the dashboard once the reading is ready.</span>
              </div>
            </div>
          </section>

          <section id="future" className="future-reveal-panel">
            <div className="future-cosmos">
              <span className="future-star s1" />
              <span className="future-star s2" />
              <span className="future-star s3" />
              <span className="future-orbit" />
            </div>
            <div className="future-reveal-copy">
              <span className="mini-label">Premium reveal</span>
              <h3>Know your future</h3>
              <p>
                This is not a fixed year list. Based on the reading, the system will reveal the important future period that matters for you — it may cover one year or more depending on the astrological analysis.
              </p>
              <div className="future-points">
                <span>Important upcoming phase</span>
                <span>Opportunities and cautions</span>
                <span>Personal direction to focus on</span>
              </div>
            </div>
            <div className="future-price-card">
              <small>Future access</small>
              <strong>₹500</strong>
              <button className="primary-action"><CreditCard size={17} /> Unlock future</button>
            </div>
          </section>

          <section id="appointment" className="appointment-entry-panel">
            <div className="appointment-entry-copy">
              <span className="mini-label">Personal consultation</span>
              <h3>Book appointment</h3>
              <p>
                Select your preferred date, time and the topics you want to discuss. The appointment fee is ₹20,000. After payment, the offline team will allot and confirm your final slot.
              </p>
            </div>
            <button className="appointment-open-btn" onClick={() => setAppointmentOpen((value) => !value)}>
              {appointmentOpen ? "Hide booking form" : "Open booking form"}
              <ChevronRight size={18} />
            </button>
          </section>

          {appointmentOpen && (
            <section className="appointment-booking-panel">
              <div className="section-head-row">
                <div>
                  <span className="mini-label">Appointment request</span>
                  <h3>Choose your consultation focus</h3>
                  <p>Select any minimum 3 topics. Selected rows will be highlighted.</p>
                </div>
                <div className="fee-box">
                  <small>Appointment fee</small>
                  <strong>₹20,000</strong>
                </div>
              </div>

              <div className="appointment-form-preview">
                <label>
                  Preferred date
                  <input type="date" />
                </label>
                <label>
                  Preferred time
                  <input type="time" />
                </label>
              </div>

              <div className="option-panel-title">
                <HelpCircle size={18} /> {selectedText}
              </div>

              <div className="consultation-row-list">
                {consultationOptions.map((option, index) => {
                  const selected = selectedTopics.includes(option);
                  return (
                    <button
                      type="button"
                      className={selected ? "consultation-row selected" : "consultation-row"}
                      key={option}
                      onClick={() => toggleTopic(option)}
                    >
                      <span className="option-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="option-name">{option}</span>
                      <span className="option-check">{selected ? "Selected" : "Select"}</span>
                    </button>
                  );
                })}
              </div>

              <div className="appointment-submit-row clean-submit-row">
                <button className="primary-action" disabled={!canProceedAppointment}>
                  <CreditCard size={17} /> Proceed for payment
                </button>
                <span>
                  {canProceedAppointment
                    ? "After payment, the offline team will allot your confirmed slot."
                    : "Please select minimum 3 consultation topics to proceed."}
                </span>
              </div>
            </section>
          )}

          <section id="slot" className="account-details-panel slot-panel">
            <div className="slot-icon"><CalendarCheck size={26} /></div>
            <div>
              <span className="mini-label">Slot notification</span>
              <h3>Allotted appointment slot</h3>
              <p>Your confirmed slot will appear here after the offline team reviews your request.</p>
              <div className="slot-status-box">
                <strong>Status: Awaiting allotment</strong>
                <span>Notification will be shown in dashboard and can also be sent by SMS / email later.</span>
              </div>
            </div>
          </section>

          <section id="payments" className="account-details-panel payments-panel">
            <h3>Payments and purchases</h3>
            <div className="payment-table">
              <div><b>Past reading</b><span>Free</span><em>Preparing</em></div>
              <div><b>Know future</b><span>₹500</span><em>Not purchased</em></div>
              <div><b>Appointment</b><span>₹20,000</span><em>Payment pending</em></div>
            </div>
          </section>

          <section id="settings" className="account-details-panel">
            <h3>Account details</h3>
            <div className="detail-list">
              <span><b>Name</b>{account.name}</span>
              <span><b>Phone</b>{account.phone}</span>
              <span><b>Email</b>{account.email}</span>
              <span><b>Date of birth</b>{account.dob}</span>
              <span><b>Time of birth</b>{account.birthTime}</span>
              <span><b>Place of birth</b>{account.birthPlace}</span>
            </div>
          </section>
        </main>
      </div>

      <footer className="account-footer">
        <strong>Your Good Time</strong>
        <span>Past reading • Know future • Appointment request • Secure account</span>
      </footer>
    </div>
  );
}
