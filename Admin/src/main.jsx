import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Flower2,
  Landmark,
  CreditCard,
  Settings,
  LogOut,
  Search,
  Bell,
  Menu,
  X,
  ChevronRight,
  Clock3,
  MapPin,
  Video,
  Image,
  Eye,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Plus,
  Edit3,
  UserRound,
  Phone,
  Mail,
  CalendarClock,
  IndianRupee,
  ShieldCheck,
  Send,
  Save,
  WandSparkles,
  Navigation,
  PlayCircle,
  Star,
} from 'lucide-react';
import './App.css';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'parikaaram', label: 'Parikaaram', icon: Flower2 },
  { id: 'temples', label: 'Temple Master', icon: Landmark },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const users = [
  { id: 1, name: 'Ramesh Kumar', mobile: '+91 98420 11223', email: 'ramesh@example.com', dob: '25 Oct 1992', time: '02:30 PM', place: 'Chennai', status: 'Active', paid: '₹500', type: 'Career Question' },
  { id: 2, name: 'Priya S', mobile: '+91 90031 88442', email: 'priya@example.com', dob: '31 May 1998', time: '04:30 AM', place: 'Madurai', status: 'Active', paid: '₹1,000', type: 'Parikaaram' },
  { id: 3, name: 'Arun V', mobile: '+91 98949 22011', email: 'arun@example.com', dob: '11 Jan 1990', time: '11:15 AM', place: 'Coimbatore', status: 'Pending', paid: '₹500', type: 'Business Question' },
  { id: 4, name: 'Meena R', mobile: '+91 94431 77129', email: 'meena@example.com', dob: '08 Aug 1995', time: '07:40 PM', place: 'Trichy', status: 'Active', paid: '₹500', type: 'Marriage Question' },
];

const slots = [
  { id: 1, time: '09:00 AM - 10:00 AM', status: 'available' },
  { id: 2, time: '10:00 AM - 11:00 AM', status: 'booked', user: users[0], question: 'Will my career improve this year? I am planning to change job and need guidance.' },
  { id: 3, time: '11:00 AM - 12:00 PM', status: 'available' },
  { id: 4, time: '12:00 PM - 01:00 PM', status: 'booked', user: users[1], question: 'Need parikaaram guidance for family peace and marriage delay.' },
  { id: 5, time: '02:00 PM - 03:00 PM', status: 'completed', user: users[3], question: 'Marriage timing and family situation.' },
  { id: 6, time: '03:00 PM - 04:00 PM', status: 'available' },
  { id: 7, time: '04:00 PM - 05:00 PM', status: 'booked', user: users[2], question: 'Business expansion and investment decision.' },
];

const temples = [
  { id: 1, name: 'Sri Subramanya Swamy Temple', god: 'Lord Murugan', place: 'Palani, Tamil Nadu', benefit: 'Career progress, courage, delayed marriage support', img: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=900&q=80' },
  { id: 2, name: 'Sri Meenakshi Amman Temple', god: 'Goddess Meenakshi', place: 'Madurai, Tamil Nadu', benefit: 'Family harmony, prosperity, relationship blessings', img: 'https://images.unsplash.com/photo-1577083753695-e010191bacb5?auto=format&fit=crop&w=900&q=80' },
  { id: 3, name: 'Sri Ranganathaswamy Temple', god: 'Lord Ranganatha', place: 'Srirangam, Tamil Nadu', benefit: 'Peace, wealth stability, spiritual clarity', img: 'https://images.unsplash.com/photo-1623745493572-8f7f76e9381b?auto=format&fit=crop&w=900&q=80' },
];

const requests = [
  { id: 'PR-1001', user: users[1], request: 'Temple remedy for marriage delay', status: 'Pending', date: '15 Jun 2026' },
  { id: 'PR-1002', user: users[0], request: 'Career growth parikaaram page', status: 'Draft', date: '14 Jun 2026' },
  { id: 'PR-1003', user: users[3], request: 'Family peace temple remedy', status: 'Published', date: '13 Jun 2026' },
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  return (
    <div className="admin-shell">
      <Sidebar active={active} setActive={setActive} drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} onLogout={() => setLoggedIn(false)} />
      <main className="admin-main">
        <Topbar active={active} setDrawerOpen={setDrawerOpen} />
        <div className="page-wrap">
          {active === 'dashboard' && <Dashboard setActive={setActive} />}
          {active === 'appointments' && <Appointments />}
          {active === 'users' && <UsersPage />}
          {active === 'parikaaram' && <Parikaaram />}
          {active === 'temples' && <TempleMaster />}
          {active === 'payments' && <Payments />}
          {active === 'settings' && <SettingsPage />}
        </div>
      </main>
    </div>
  );
}

function Login({ onLogin }) {
  return (
    <div className="login-page">
      <div className="login-stars" />
      <div className="login-brand-panel">
        <div className="brand-mark"><Sparkles size={30} /></div>
        <p className="eyebrow">Your Good Time</p>
        <h1>Admin Console</h1>
        <p>Manage appointments, user questions, temple masters, and parikaaram page publishing from one premium dashboard.</p>
        <div className="login-feature"><ShieldCheck size={18} /> Secure internal portal</div>
      </div>
      <div className="login-card">
        <div className="card-glow" />
        <h2>Welcome back</h2>
        <p>Sign in to continue to the admin portal.</p>
        <label>Email</label>
        <input defaultValue="admin@yourgoodtime.com" />
        <label>Password</label>
        <input type="password" defaultValue="admin123" />
        <button className="primary-btn" onClick={onLogin}>Login <ChevronRight size={18} /></button>
        <small>Version 1.0 • UI signoff build</small>
      </div>
    </div>
  );
}

function Sidebar({ active, setActive, drawerOpen, setDrawerOpen, onLogout }) {
  return (
    <aside className={`sidebar ${drawerOpen ? 'open' : ''}`}>
      <button className="mobile-close" onClick={() => setDrawerOpen(false)}><X /></button>
      <div className="side-brand">
        <div className="brand-mark small"><Sparkles size={20} /></div>
        <div><b>Your Good Time</b><span>Admin Portal</span></div>
      </div>
      <nav>
        {navItems.map((item) => {
          const Icon = item.icon;
          return <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => { setActive(item.id); setDrawerOpen(false); }}><Icon size={19} />{item.label}</button>;
        })}
      </nav>
      <button className="logout" onClick={onLogout}><LogOut size={18} /> Logout</button>
    </aside>
  );
}

function Topbar({ active, setDrawerOpen }) {
  const title = navItems.find((n) => n.id === active)?.label || 'Dashboard';
  return (
    <header className="topbar">
      <button className="hamburger" onClick={() => setDrawerOpen(true)}><Menu /></button>
      <div><p className="eyebrow">Admin Console</p><h2>{title}</h2></div>
      <div className="top-actions">
        <div className="search"><Search size={18} /><input placeholder="Search user, appointment, temple..." /></div>
        <button className="icon-btn"><Bell size={19} /><span /></button>
        <div className="admin-pill"><UserRound size={18} /> Admin</div>
      </div>
    </header>
  );
}

function Dashboard({ setActive }) {
  const cards = [
    ['Today Appointments', '24', CalendarClock, '+8 from yesterday'],
    ['Pending Allocations', '8', AlertCircle, 'Need admin action'],
    ['Parikaaram Requests', '17', Flower2, '5 new requests'],
    ['Revenue Today', '₹12,500', IndianRupee, 'Paid consultations'],
  ];
  return (
    <section className="fade-in">
      <div className="hero-admin-card">
        <div>
          <p className="eyebrow">Daily overview</p>
          <h1>Appointments, questions and remedies in one place.</h1>
          <p>Designed for backend admin teams to allocate one-hour slots and publish beautiful parikaaram pages.</p>
        </div>
        <button className="primary-btn" onClick={() => setActive('appointments')}>Allocate Slot <ChevronRight size={18} /></button>
      </div>
      <div className="stat-grid">
        {cards.map(([title, value, Icon, note]) => <div className="stat-card" key={title}><div><p>{title}</p><h3>{value}</h3><span>{note}</span></div><Icon size={28} /></div>)}
      </div>
      <div className="dashboard-grid">
        <div className="panel large"><PanelTitle title="Today Slot Overview" action="View all" /><MiniCalendar /><SlotLegend /></div>
        <div className="panel"><PanelTitle title="Recent Requests" action="Open" />{requests.map((r) => <RequestMini key={r.id} r={r} />)}</div>
      </div>
    </section>
  );
}

function MiniCalendar() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  return <div className="mini-calendar">{days.map((d) => <div key={d} className={d % 7 === 0 ? 'complete' : d % 5 === 0 ? 'booked' : d % 4 === 0 ? 'pending' : ''}>{d}</div>)}</div>;
}

function SlotLegend() { return <div className="legend"><span><i className="available" /> Available</span><span><i className="booked" /> Booked</span><span><i className="complete" /> Completed</span></div>; }
function RequestMini({ r }) { return <div className="request-mini"><div><b>{r.user.name}</b><p>{r.request}</p></div><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></div>; }
function PanelTitle({ title, action }) { return <div className="panel-title"><h3>{title}</h3><button>{action}</button></div>; }

function Appointments() {
  const [selected, setSelected] = useState(slots[1]);
  return (
    <section className="appointments-grid fade-in">
      <div className="panel calendar-panel">
        <PanelTitle title="Appointment Calendar" action="June 2026" />
        <MiniCalendar />
        <button className="secondary-btn"><Plus size={17} /> Add Manual Appointment</button>
      </div>
      <div className="panel slot-panel">
        <PanelTitle title="18 June Slots" action="1 hour / slot" />
        <div className="slot-list">
          {slots.map((slot) => <button key={slot.id} className={`slot-card ${slot.status} ${selected?.id === slot.id ? 'selected' : ''}`} onClick={() => setSelected(slot)}><Clock3 size={18} /><div><b>{slot.time}</b><span>{slot.status === 'available' ? 'Available' : `${slot.user?.name} • ${slot.status}`}</span></div><ChevronRight size={18} /></button>)}
        </div>
      </div>
      <AppointmentDrawer selected={selected} />
    </section>
  );
}

function AppointmentDrawer({ selected }) {
  return (
    <div className="panel detail-panel">
      <PanelTitle title="Slot Details" action={selected?.status || 'Available'} />
      {selected?.status === 'available' ? <div className="empty-state"><CalendarDays size={42} /><h3>Available Slot</h3><p>Select a pending user request and allocate this slot.</p><button className="primary-btn">Allocate Slot</button></div> : <>
        <div className="profile-row"><div className="avatar">{selected.user.name.charAt(0)}</div><div><h3>{selected.user.name}</h3><p>{selected.user.mobile}</p></div></div>
        <div className="info-grid"><span>DOB<b>{selected.user.dob}</b></span><span>Birth Time<b>{selected.user.time}</b></span><span>Birth Place<b>{selected.user.place}</b></span><span>Payment<b>{selected.user.paid}</b></span></div>
        <div className="question-box"><p>User Question</p><b>{selected.question}</b></div>
        <div className="action-row"><button className="primary-btn">Complete</button><button className="secondary-btn">Reschedule</button><button className="danger-btn">Cancel</button></div>
      </>}
    </div>
  );
}

function UsersPage() {
  const [selected, setSelected] = useState(users[0]);
  return <section className="users-layout fade-in"><div className="panel"><PanelTitle title="Registered Users" action="Export" />{users.map((u) => <button className={`user-line ${selected.id === u.id ? 'active' : ''}`} key={u.id} onClick={() => setSelected(u)}><div className="avatar">{u.name[0]}</div><div><b>{u.name}</b><p>{u.type}</p></div><span>{u.status}</span></button>)}</div><UserProfile user={selected} /></section>;
}

function UserProfile({ user }) {
  return <div className="panel user-profile"><div className="profile-header"><div className="avatar big">{user.name[0]}</div><div><h2>{user.name}</h2><p>{user.type}</p></div><span className="badge active">{user.status}</span></div><div className="info-grid"><span><Phone size={15} /> Mobile<b>{user.mobile}</b></span><span><Mail size={15} /> Email<b>{user.email}</b></span><span>DOB<b>{user.dob}</b></span><span>Birth Time<b>{user.time}</b></span><span>Birth Place<b>{user.place}</b></span><span>Paid<b>{user.paid}</b></span></div><h3>Activity Timeline</h3><div className="timeline"><p><i /> Registration completed</p><p><i /> Past prediction viewed</p><p><i /> Future prediction purchased</p><p><i /> Question submitted for appointment</p></div></div>;
}

function Parikaaram() {
  const [form, setForm] = useState({ temple: temples[0].name, god: temples[0].god, title: 'Career Growth Temple Remedy', benefits: 'Improves courage, clarity, confidence and career progress.', why: 'Suggested based on the user request and current life situation.', steps: 'Visit temple on Tuesday morning. Offer flowers and light a ghee lamp. Pray with a clear sankalpam.', day: 'Tuesday / Karthigai day', items: 'Flowers, fruits, ghee lamp, coconut', notes: 'Complete the prayer with family members if possible.' });
  const selectedTemple = temples.find((t) => t.name === form.temple) || temples[0];
  return (
    <section className="parikaaram-layout fade-in">
      <div className="panel request-queue"><PanelTitle title="Request Queue" action="3 Pending" />{requests.map((r) => <RequestMini key={r.id} r={r} />)}</div>
      <div className="builder-grid">
        <div className="panel builder-form"><PanelTitle title="Create Parikaaram Page" action="Live Builder" />
          <Field label="Select Temple"><select value={form.temple} onChange={(e) => setForm({ ...form, temple: e.target.value, god: temples.find(t => t.name === e.target.value)?.god || form.god })}>{temples.map(t => <option key={t.id}>{t.name}</option>)}</select></Field>
          <Field label="God"><input value={form.god} onChange={(e) => setForm({ ...form, god: e.target.value })} /></Field>
          <Field label="Title"><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Benefits"><textarea value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} /></Field>
          <Field label="Why Recommended"><textarea value={form.why} onChange={(e) => setForm({ ...form, why: e.target.value })} /></Field>
          <Field label="Parikaaram Steps"><textarea value={form.steps} onChange={(e) => setForm({ ...form, steps: e.target.value })} /></Field>
          <div className="two-fields"><Field label="Best Day"><input value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} /></Field><Field label="Items Required"><input value={form.items} onChange={(e) => setForm({ ...form, items: e.target.value })} /></Field></div>
          <Field label="Special Notes"><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></Field>
          <div className="media-actions"><button><Image size={17} /> Gallery</button><button><Video size={17} /> Video</button><button><MapPin size={17} /> Map</button></div>
          <div className="action-row"><button className="secondary-btn"><Save size={17} /> Save Draft</button><button className="secondary-btn"><Eye size={17} /> Preview</button><button className="primary-btn"><Send size={17} /> Publish & Map</button></div>
        </div>
        <ParikaaramPreview form={form} temple={selectedTemple} />
      </div>
    </section>
  );
}

function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label>; }

function ParikaaramPreview({ form, temple }) {
  return <div className="preview-phone"><div className="preview-top"><img src={temple.img} /><div><p>Parikaaram Page Preview</p><h2>{form.title}</h2><span><MapPin size={14} /> {temple.place}</span></div></div><div className="preview-section"><h3><Star size={18} /> {form.god}</h3><p>{temple.benefit}</p></div><div className="preview-section"><h3>Why this temple is suggested</h3><p>{form.why}</p></div><div className="preview-section"><h3>Benefits</h3><p>{form.benefits}</p></div><div className="preview-section"><h3>Parikaaram Steps</h3><p>{form.steps}</p></div><div className="preview-pills"><span>{form.day}</span><span>{form.items}</span></div><div className="preview-gallery"><div><PlayCircle /></div><div><Image /></div><div><Navigation /></div></div></div>;
}

function TempleMaster() {
  return <section className="fade-in"><div className="section-head"><div><p className="eyebrow">Temple master</p><h1>Manage temples for parikaaram pages</h1></div><button className="primary-btn"><Plus size={18} /> Add Temple</button></div><div className="temple-grid">{temples.map((t) => <div className="temple-card" key={t.id}><img src={t.img} /><div><h3>{t.name}</h3><p><Landmark size={15} /> {t.god}</p><p><MapPin size={15} /> {t.place}</p><span>{t.benefit}</span><div className="action-row"><button className="secondary-btn"><Eye size={16} /> View</button><button className="secondary-btn"><Edit3 size={16} /> Edit</button></div></div></div>)}</div></section>;
}

function Payments() {
  return <section className="fade-in"><div className="section-head"><div><p className="eyebrow">Payments</p><h1>Consultation and parikaaram payments</h1></div></div><div className="panel"><table><thead><tr><th>User</th><th>Type</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead><tbody>{users.map((u, i) => <tr key={u.id}><td>{u.name}</td><td>{u.type}</td><td>{i === 1 ? '₹1,000' : '₹500'}</td><td><span className="badge active">Paid</span></td><td>{15 - i} Jun 2026</td></tr>)}</tbody></table></div></section>;
}

function SettingsPage() {
  return <section className="settings-grid fade-in"><div className="panel"><PanelTitle title="Admin Users" action="Add" /><div className="setting-line"><span>Super Admin</span><b>Full access</b></div><div className="setting-line"><span>Appointment Admin</span><b>Slot allocation</b></div><div className="setting-line"><span>Content Admin</span><b>Temple pages</b></div></div><div className="panel"><PanelTitle title="Slot Settings" action="Edit" /><div className="setting-line"><span>Slot duration</span><b>1 Hour</b></div><div className="setting-line"><span>Working hours</span><b>09 AM - 05 PM</b></div><div className="setting-line"><span>Weekly off</span><b>Sunday</b></div></div><div className="panel"><PanelTitle title="Pricing Settings" action="Edit" /><div className="setting-line"><span>Future year prediction</span><b>₹500</b></div><div className="setting-line"><span>Parikaaram page</span><b>₹500</b></div></div></section>;
}

createRoot(document.getElementById('root')).render(<App />);
