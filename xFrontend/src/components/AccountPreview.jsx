import { ArrowLeft, Clock, Lock, Play } from 'lucide-react';

export default function AccountPreview({ account, onBackHome }) {
  const displayName = account?.fullName || 'Member';
  return (
    <div className="account-page">
      <aside className="account-side">
        <strong>Your Good Time</strong>
        <span>Private Video Library</span>
        <button className="ghost-btn" type="button" onClick={onBackHome}><ArrowLeft size={17} /> Back Home</button>
      </aside>
      <main className="account-main">
        <p className="eyebrow">Welcome back</p>
        <h1>{displayName}, your timeline is being prepared.</h1>
        <p className="account-intro">Your past 10 years prediction video will appear here first. Future videos will stay locked until purchase.</p>
        <section className="account-video-row">
          <article className="account-video featured">
            <span className="account-play"><Clock size={24} /></span>
            <h2>Past 10 Years Prediction</h2>
            <p>Preparing your free video.</p>
            <button className="primary-btn" type="button"><Play size={18} /> Play When Ready</button>
          </article>
          <article className="account-video locked"><Lock size={24} /><h2>Future Year</h2><p>Unlock for ₹500.</p></article>
          <article className="account-video locked"><Lock size={24} /><h2>Parikaaram</h2><p>Unlock for ₹500.</p></article>
        </section>
      </main>
    </div>
  );
}
