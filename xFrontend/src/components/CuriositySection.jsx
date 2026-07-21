import { LockKeyhole, Sparkles, UserCheck } from "lucide-react";

const points = [
  {
    icon: Sparkles,
    title: "Start with your past",
    text: "The first experience is designed around your past, so you can personally judge the relevance before exploring anything else."
  },
  {
    icon: UserCheck,
    title: "Only birth details needed",
    text: "Name, phone, email, date of birth, time of birth and place of birth are captured to create your private account."
  },
  {
    icon: LockKeyhole,
    title: "Private account access",
    text: "Your reading status, appointment option and future access stay inside your secure account dashboard."
  }
];

export default function CuriositySection() {
  return (
    <section id="why" className="light-section">
      <div className="section-heading">
        <span>Why people start here</span>
        <h2>First, review what already happened.</h2>
        <p>
          The experience is simple: create your account, submit your birth details, and begin with your past reading before moving to future guidance or appointments.
        </p>
      </div>
      <div className="insight-grid">
        {points.map(({ icon: Icon, title, text }) => (
          <article className="insight-card" key={title}>
            <div className="insight-icon"><Icon size={22} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
