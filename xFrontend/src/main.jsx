import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bell, CalendarClock, ChevronRight, Clock3, Eye, Home, KeyRound, Lock, LogOut, Mail, MoonStar, Phone, ShieldCheck, Sparkles, UserRound, WandSparkles, X, MessageCircle, FileText, Gift, Sun, TrendingUp, Flower2, CircleHelp, Gem } from 'lucide-react';
import './App.css';
import astrologerPhoto from './assets/astrologer.png';

const productionApiBase = 'https://ygtapi.asquareai.com';
const localApiBase = 'http://127.0.0.1:8000';

function getApiBase() {
  const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim();
  if (configuredApiBase) {
    return configuredApiBase.replace(/\/$/, '');
  }

  const hostname = window.location.hostname;
  const isLocalHost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
  const isPrivateNetwork = (
    hostname.startsWith('192.168.') ||
    hostname.startsWith('10.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(hostname)
  );

  return isLocalHost || isPrivateNetwork ? localApiBase : productionApiBase;
}

const consultationOptions = [
  'Career growth and job change',
  'Business and money decisions',
  'Marriage and relationship clarity',
  'Family situation and peace',
  'Health and mental strength',
  'Property, vehicle or asset decision',
  'Foreign travel or relocation',
  'Education and children guidance',
  'Legal or conflict situation',
  'Spiritual remedy direction',
];

function loadRazorpayCheckoutScript() {
  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function RazorpayTestPage() {
  const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_T4ctgqJJodtqoU';
  const [amount, setAmount] = useState('1');
  const [name, setName] = useState('Test User');
  const [email, setEmail] = useState('test.user@example.com');
  const [phone, setPhone] = useState('9876543210');
  const [status, setStatus] = useState('');
  const [paymentInfo, setPaymentInfo] = useState(null);

  const payNow = async () => {
    const amountValue = Number(amount);
    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      setStatus('Enter a valid amount greater than 0.');
      return;
    }

    setStatus('Loading Razorpay Checkout...');
    const isScriptLoaded = await loadRazorpayCheckoutScript();

    if (!isScriptLoaded) {
      setStatus('Unable to load Razorpay Checkout. Check your internet and try again.');
      return;
    }

    const options = {
      key: keyId,
      amount: Math.round(amountValue * 100),
      currency: 'INR',
      name: 'Your Good Time - Test Payment',
      description: 'Frontend Razorpay Test Checkout',
      handler: (response) => {
        setPaymentInfo(response);
        setStatus('Payment completed in test mode.');
      },
      prefill: {
        name,
        email,
        contact: phone,
      },
      theme: {
        color: '#1e40af',
      },
      modal: {
        ondismiss: () => {
          setStatus('Checkout was closed before payment completion.');
        },
      },
    };

    const razorpayCheckout = new window.Razorpay(options);
    razorpayCheckout.on('payment.failed', (response) => {
      const failure = response.error || {};
      setPaymentInfo({
        error_code: failure.code,
        error_description: failure.description,
        error_source: failure.source,
        error_step: failure.step,
        error_reason: failure.reason,
      });
      setStatus('Payment failed in test mode.');
    });
    razorpayCheckout.open();
  };

  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(140deg, #eff6ff 0%, #ffffff 40%, #f0fdf4 100%)', padding: '24px' }}>
      <section style={{ maxWidth: '760px', margin: '0 auto', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '20px', padding: '24px', boxShadow: '0 12px 40px rgba(15, 23, 42, 0.08)' }}>
        <h1 style={{ margin: '0 0 8px', color: '#0f172a' }}>Razorpay Test Checkout</h1>
        <p style={{ margin: '0 0 20px', color: '#334155' }}>Use route <strong>/razorpay-test</strong> to validate test payments from frontend.</p>

        <div style={{ display: 'grid', gap: '12px' }}>
          <label style={{ display: 'grid', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#1e293b' }}>Amount (INR)</span>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" min="1" step="1" style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
          </label>

          <label style={{ display: 'grid', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#1e293b' }}>Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
          </label>

          <label style={{ display: 'grid', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#1e293b' }}>Email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
          </label>

          <label style={{ display: 'grid', gap: '6px' }}>
            <span style={{ fontWeight: 600, color: '#1e293b' }}>Phone</span>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }} />
          </label>

          <button type="button" onClick={payNow} style={{ marginTop: '8px', background: '#1d4ed8', color: '#ffffff', border: 0, borderRadius: '10px', padding: '12px 14px', fontWeight: 700, cursor: 'pointer' }}>
            Pay with Razorpay (Test)
          </button>
        </div>

        <div style={{ marginTop: '18px', padding: '12px', background: '#f8fafc', borderRadius: '10px', color: '#0f172a' }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Key ID in use: {keyId}</p>
          <p style={{ margin: '6px 0 0', color: '#475569' }}>Never put your Razorpay Key Secret in frontend code. Keep it only in backend for order creation and signature verification.</p>
        </div>

        {status && <p style={{ marginTop: '16px', color: '#0f172a' }}>{status}</p>}

        {paymentInfo && (
          <pre style={{ marginTop: '12px', background: '#0f172a', color: '#e2e8f0', borderRadius: '10px', padding: '12px', overflowX: 'auto' }}>
            {JSON.stringify(paymentInfo, null, 2)}
          </pre>
        )}
      </section>
    </main>
  );
}

function App() {
  const [page, setPage] = useState('splash');
  const [accountPage, setAccountPage] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  if (window.location.pathname === '/razorpay-test') {
    return <RazorpayTestPage />;
  }

  if (window.location.pathname === '/' || window.location.pathname === '/pastvideo') {
    return <PastVideoTestPage mode="past" />;
  }

  if (window.location.pathname === '/futurevideo') {
    return <PastVideoTestPage mode="future" />;
  }

  if (page === 'splash') {
    return <SplashScreen onFinish={() => setPage('home')} />;
  }

  const openAccount = (view = 'dashboard') => {
    setAccountPage(view);
    setPage('account');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLogin = () => {
    setPage('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegister = (profile) => {
    setUser(profile);
    openAccount('dashboard');
  };

  if (page === 'account') {
    return <AccountApp user={user} setUser={setUser} view={accountPage} setView={setAccountPage} goHome={() => setPage('home')} />;
  }

  if (page === 'login') {
    return <LoginPage onBack={() => setPage('home')} onSuccess={(profile) => { setUser(profile); openAccount('dashboard'); }} />;
  }

  return <Landing onStart={() => setShowRegisterModal(true)} onLogin={openLogin} page={page} setPage={setPage} onRegister={handleRegister} showRegisterModal={showRegisterModal} setShowRegisterModal={setShowRegisterModal} />;
}

function PastVideoTestPage({ mode = 'past' }) {
  const isFuture = mode === 'future';
  const laknams = ['MESHAM', 'RISHABAM', 'MITHUNAM', 'KADAGAM', 'SIMMAM', 'KANNI', 'THULAM', 'VIRUCHIGAM', 'DHANUSU', 'MAGARAM', 'KUMBAM', 'MEENAM'];
  const nakshatras = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsha', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Shadha', 'Uttara Shadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];
  const workbookLagnams = ['Mesha', 'Vrishabha', 'Mithuna', 'Kataka', 'Simha', 'Kanya', 'Thula', 'Virishika', 'Dhanus', 'Makara', 'Kumbha', 'Meena'];
  const workbookRasiNakshatraRows = [
    ['Mesha', 'Aswini'],
    ['Mesha', 'Bharani'],
    ['Mesha', 'Krittika'],
    ['Vrishabha', 'Krittika'],
    ['Vrishabha', 'Rohini'],
    ['Vrishabha', 'Mrigasira'],
    ['Mithuna', 'Mrigasira'],
    ['Mithuna', 'Ardra'],
    ['Mithuna', 'Punarvasu'],
    ['Kataka', 'Punarvasu'],
    ['Kataka', 'Pushya'],
    ['Kataka', 'Ashlesha'],
    ['Simha', 'Makha'],
    ['Simha', 'Poorvaphalguni'],
    ['Simha', 'Uttaraphalguni'],
    ['Kanya', 'Uttaraphalguni'],
    ['Kanya', 'Hastha'],
    ['Kanya', 'Chitra'],
    ['Thula', 'Chitra'],
    ['Thula', 'Swathi'],
    ['Thula', 'Vishakha'],
    ['Virishika', 'Vishakha'],
    ['Virishika', 'Anuradha'],
    ['Virishika', 'Jyestha'],
    ['Dhanus', 'Moola'],
    ['Dhanus', 'Poorvashada'],
    ['Dhanus', 'Uttarashada'],
    ['Makara', 'Uttarashada'],
    ['Makara', 'Sravana'],
    ['Makara', 'Dhanistha'],
    ['Kumbha', 'Dhanistha'],
    ['Kumbha', 'Satabhisha'],
    ['Kumbha', 'Poorvabhadrapada'],
    ['Meena', 'Poorvabhadrapada'],
    ['Meena', 'Uttarabhadrapada'],
    ['Meena', 'Revathi'],
  ];
  const workbookNameMap = {
    MESHAM: 'Mesha',
    RISHABAM: 'Vrishabha',
    MITHUNAM: 'Mithuna',
    KADAGAM: 'Kataka',
    SIMMAM: 'Simha',
    KANNI: 'Kanya',
    THULAM: 'Thula',
    VIRUCHIGAM: 'Virishika',
    DHANUSU: 'Dhanus',
    MAGARAM: 'Makara',
    KUMBAM: 'Kumbha',
    MEENAM: 'Meena',
    Ashwini: 'Aswini',
    Bharani: 'Bharani',
    Krittika: 'Krittika',
    Rohini: 'Rohini',
    Mrigashirsha: 'Mrigasira',
    Ardra: 'Ardra',
    Punarvasu: 'Punarvasu',
    Pushya: 'Pushya',
    Ashlesha: 'Ashlesha',
    Magha: 'Makha',
    'Purva Phalguni': 'Poorvaphalguni',
    'Uttara Phalguni': 'Uttaraphalguni',
    Hasta: 'Hastha',
    Chitra: 'Chitra',
    Swati: 'Swathi',
    Vishakha: 'Vishakha',
    Anuradha: 'Anuradha',
    Jyeshtha: 'Jyestha',
    Mula: 'Moola',
    'Purva Shadha': 'Poorvashada',
    'Uttara Shadha': 'Uttarashada',
    Shravana: 'Sravana',
    Dhanishta: 'Dhanistha',
    Shatabhisha: 'Satabhisha',
    'Purva Bhadrapada': 'Poorvabhadrapada',
    'Uttara Bhadrapada': 'Uttarabhadrapada',
    Revati: 'Revathi',
  };
  const dashaPlanets = ['SUN', 'MOON', 'MARS', 'MERCURY', 'JUPITER', 'VENUS', 'SATURN', 'RAHU', 'KETU'];
  const positions = Array.from({ length: 12 }, (_, index) => String(index + 1));
  const [form, setForm] = useState({
    name: 'Test User',
    dob: '5-3-1996 21:39',
    placeOfBirth: 'Chennai, Tamil Nadu',
  });
  const [backendInput, setBackendInput] = useState({
    currentLaknam: 'KUMBAM',
    rasi: 'DHANUSU',
    nakshatra: 'Purva Shadha',
    dashaPeriods: [
      { currentDasha: 'RAHU', position: '8', startDateTime: '5-3-2012 21:39', endDateTime: '6-3-2030 9:39' },
    ],
  });
  const [resultRows, setResultRows] = useState([]);
  const [introVideoCode, setIntroVideoCode] = useState('');
  const [backendResult, setBackendResult] = useState(null);
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const calculatedCurrentAge = getCurrentAgeFromDob(form.dob);
  const [futureAge, setFutureAge] = useState('');
  const currentAgeValue = isFuture ? (futureAge || calculatedCurrentAge || '') : (calculatedCurrentAge || '');

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const updateBackend = (key, value) => setBackendInput((old) => ({ ...old, [key]: value }));
  const updateDashaPeriod = (index, key, value) => {
    setBackendInput((old) => ({
      ...old,
      dashaPeriods: old.dashaPeriods.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item),
    }));
  };
  const addDashaPeriod = () => {
    setBackendInput((old) => ({
      ...old,
      dashaPeriods: [...old.dashaPeriods, { currentDasha: 'RAHU', position: '8', startDateTime: '5-3-2012 21:39', endDateTime: '6-3-2030 9:39' }],
    }));
  };
  const removeDashaPeriod = (index) => {
    setBackendInput((old) => ({
      ...old,
      dashaPeriods: old.dashaPeriods.length === 1 ? old.dashaPeriods : old.dashaPeriods.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setApiError('');
    setIsSubmitting(true);

    try {
      const apiBase = getApiBase();
      const response = await fetch(`${apiBase}/api/${isFuture ? 'futurevideo' : 'pastvideo'}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(buildApiPayload()),
      });
      const payload = await response.json();

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || `${isFuture ? 'Future' : 'Past'} video API request failed`);
      }

      setIntroVideoCode(payload.data.introVideoNumber || '');
      setBackendResult(payload.data.backendResult);
      setResultRows(payload.data.rows || []);
    } catch (error) {
      setIntroVideoCode('');
      setResultRows([]);
      setBackendResult(null);
      setApiError(error.message || `${isFuture ? 'Future' : 'Past'} video API request failed`);
    } finally {
      setIsSubmitting(false);
    }
  };

  function buildApiPayload() {
    const payload = {
      name: form.name,
      dob: form.dob,
      placeOfBirth: form.placeOfBirth,
      currentLaknam: backendInput.currentLaknam,
      rasi: backendInput.rasi,
      nakshatra: backendInput.nakshatra,
      dashaPeriods: backendInput.dashaPeriods,
    };

    if (isFuture && currentAgeValue !== '') {
      payload.currentAge = Number(currentAgeValue);
    }

    return payload;
  }

  function parseDateTime(value) {
    const match = String(value).trim().match(/^(\d{1,2})-(\d{1,2})-(\d{4})\s+(\d{1,2}):(\d{1,2})$/);
    if (!match) return null;
    const [, day, month, year, hour, minute] = match.map(Number);
    return new Date(year, month - 1, day, hour, minute);
  }

  function addYears(date, years) {
    const next = new Date(date);
    next.setFullYear(next.getFullYear() + years);
    return next;
  }

  function getCurrentAgeFromDob(value) {
    const dob = parseDateTime(value);
    if (!dob) return 0;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const birthdayThisYear = new Date(dob);
    birthdayThisYear.setFullYear(today.getFullYear());
    if (today < birthdayThisYear) age -= 1;
    return age;
  }

  function getWorkbookName(value) {
    return workbookNameMap[value] || value;
  }

  function getIntroVideoNumber(laknam, rasi, nakshatra) {
    const workbookLaknam = getWorkbookName(laknam);
    const workbookRasi = getWorkbookName(rasi);
    const workbookNakshatra = getWorkbookName(nakshatra);
    const laknamIndex = workbookLagnams.indexOf(workbookLaknam);
    const rasiNakshatraIndex = workbookRasiNakshatraRows.findIndex(([rowRasi, rowNakshatra]) => (
      rowRasi === workbookRasi && rowNakshatra === workbookNakshatra
    ));

    if (laknamIndex < 0 || rasiNakshatraIndex < 0) return '';
    return String((laknamIndex * workbookRasiNakshatraRows.length) + rasiNakshatraIndex + 1);
  }

  function getReportSheetName(row) {
    return row.sourceSheet || row.sheetName || row.sheet || row.sheet_name || '';
  }

  const reportSheetNames = Array.from(new Set(resultRows.map(getReportSheetName).filter(Boolean)));

  return (
    <main className="pvtest-page">
      <section className="pvtest-shell">
        <div className="pvtest-copy">
          <h1>/api/{isFuture ? 'futurevideo' : 'pastvideo'}</h1>
          {isFuture && <p>FutureVideo uses the calculated current age, today's active dasha period, and the future workbook without the Apr 30 cutoff.</p>}
        </div>

        <form className="pvtest-form" onSubmit={submit}>
          <div className="pvtest-input-row">
            <label>
              Name
              <input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Enter name" />
            </label>

            <label>
              DOB
              <input value={form.dob} onChange={(event) => update('dob', event.target.value)} placeholder="dd-mm-yyyy hh:ss" />
            </label>

            <label>
              Place of Birth
              <input value={form.placeOfBirth} onChange={(event) => update('placeOfBirth', event.target.value)} placeholder="City, State" />
            </label>
          </div>

          <button className="glow-btn pvtest-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Loading...' : `Show ${isFuture ? 'Future' : 'Past'} Result`}</button>
          {apiError && <p className="form-msg">{apiError}</p>}
        </form>

        <div className="pvtest-form pvtest-backend-form">
          <div className="pvtest-placement-head">
            <strong>Temporary Backend Values</strong>
            <button type="button" onClick={addDashaPeriod}>Add Dasha</button>
          </div>

          <div className="pvtest-input-row pvtest-backend-input-row">
            <label>
              Current Age
              <input
                type="number"
                min="1"
                max="120"
                value={currentAgeValue}
                onChange={(event) => setFutureAge(event.target.value)}
                readOnly={!isFuture}
              />
            </label>

            <label>
              Current Laknam
              <select value={backendInput.currentLaknam} onChange={(event) => updateBackend('currentLaknam', event.target.value)}>
                {laknams.map((laknam) => <option key={laknam} value={laknam}>{laknam}</option>)}
              </select>
            </label>

            <label>
              Rasi
              <select value={backendInput.rasi} onChange={(event) => updateBackend('rasi', event.target.value)}>
                {laknams.map((rasi) => <option key={rasi} value={rasi}>{rasi}</option>)}
              </select>
            </label>

            <label>
              Nakshatra
              <select value={backendInput.nakshatra} onChange={(event) => updateBackend('nakshatra', event.target.value)}>
                {nakshatras.map((nakshatra) => <option key={nakshatra} value={nakshatra}>{nakshatra}</option>)}
              </select>
            </label>
          </div>

          <div className="pvtest-placement-list">
            {backendInput.dashaPeriods.map((period, index) => (
              <div className="pvtest-placement-row" key={`${period.currentDasha}-${index}`}>
                <label>
                  Current Dasha
                  <select value={period.currentDasha} onChange={(event) => updateDashaPeriod(index, 'currentDasha', event.target.value)}>
                    {dashaPlanets.map((planet) => <option key={planet} value={planet}>{planet}</option>)}
                  </select>
                </label>

                <label>
                  Dasha Position
                  <select value={period.position} onChange={(event) => updateDashaPeriod(index, 'position', event.target.value)}>
                    {positions.map((position) => <option key={position} value={position}>{position}</option>)}
                  </select>
                </label>

                <label>
                  Start Date & Time
                  <input value={period.startDateTime} onChange={(event) => updateDashaPeriod(index, 'startDateTime', event.target.value)} placeholder="dd-mm-yyyy hh:ss" />
                </label>

                <label>
                  End Date & Time
                  <input value={period.endDateTime} onChange={(event) => updateDashaPeriod(index, 'endDateTime', event.target.value)} placeholder="dd-mm-yyyy hh:ss" />
                </label>

                <button className="pvtest-remove" type="button" onClick={() => removeDashaPeriod(index)} disabled={backendInput.dashaPeriods.length === 1}>Remove</button>
              </div>
            ))}
          </div>
        </div>

        {resultRows.length > 0 && (
          <div className="pvtest-result">
            <div className="pvtest-intro-code">
              <strong>Intro Video Number</strong>
              <span>{introVideoCode || 'No matching intro video'}</span>
            </div>

            {backendResult && (
              <div className="pvtest-backend-summary">
                <span>Current Age: <strong>{backendResult.currentAge}</strong></span>
                <span>Current Laknam: <strong>{backendResult.currentLaknam}</strong></span>
                <span>Rasi: <strong>{backendResult.rasi}</strong></span>
                <span>Nakshatra: <strong>{backendResult.nakshatra}</strong></span>
                <span>Dasha Periods: <strong>{backendResult.dashaPeriods.length}</strong></span>
                <span>Sheet Name: <strong>{reportSheetNames.join(', ') || '-'}</strong></span>
              </div>
            )}

            <table>
              <thead>
                <tr>
                  <th>Age</th>
                  <th>Year</th>
                  <th>Dasha</th>
                  <th>Lagnam</th>
                  <th>Position</th>
                  <th>Excel Row</th>
                  <th>{isFuture ? 'Dasa Start Year' : 'Dasa Start in Excel'}</th>
                  <th>Year Slot</th>
                  <th>Workbook</th>
                  <th>Sheet</th>
                  <th>Video ID</th>
                </tr>
              </thead>
              <tbody>
                {resultRows.map((row, index) => (
                  <tr key={`${row.age}-${row.dasha}-${row.position}-${index}`}>
                    <td>{row.age}</td>
                    <td>{row.year}</td>
                    <td>{row.dasha || '-'}</td>
                    <td>{row.matchedLaknam || '-'}</td>
                    <td>{row.position || '-'}</td>
                    <td>{row.excelRowNumber || '-'}</td>
                    <td>{row.effectiveStartYear || '-'}</td>
                    <td>{row.yearSlot || '-'}</td>
                    <td>{row.sourceFile || '-'}</td>
                    <td>{getReportSheetName(row) || '-'}</td>
                    <td>{row.videoCode || row.message || 'No matching video'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}


function SplashScreen({ onFinish }) {
  const messages = ['Some answers...', 'Some experiences...', 'Some turning points...', 'Are waiting to be discovered.'];
  const [messageIndex, setMessageIndex] = useState(0);

  const splashStars = useMemo(() => Array.from({ length: 74 }, (_, i) => ({
    id: i,
    left: `${(i * 43 + 11) % 100}%`,
    top: `${(i * 67 + 19) % 100}%`,
    size: `${1 + (i % 5) * 0.55}px`,
    delay: `${(i % 12) * 0.2}s`,
    opacity: 0.35 + (i % 6) * 0.1,
  })), []);

  React.useEffect(() => {
    const textTimer = setInterval(() => {
      setMessageIndex((old) => Math.min(old + 1, messages.length - 1));
    }, 680);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => {
      clearInterval(textTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <section className="splash-screen">
      <div className="splash-starfield">
        {splashStars.map((star) => (
          <i
            key={star.id}
            style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: star.delay, opacity: star.opacity }}
          />
        ))}
      </div>
      <span className="splash-planet splash-planet-orange" />
      <span className="splash-planet splash-planet-blue" />
      <span className="splash-ring splash-ring-one" />
      <span className="splash-ring splash-ring-two" />
      <span className="splash-light splash-light-one" />
      <span className="splash-light splash-light-two" />

      <div className="splash-content">
        <div className="splash-logo-mark"><Gem size={34} /></div>
        <h1>Your Good Time</h1>
        <div className="splash-message-box">
          <span key={messageIndex}>{messages[messageIndex]}</span>
        </div>
        <div className="splash-progress"><i /></div>
      </div>
    </section>
  );
}

function Landing({ page, setPage, onStart, onLogin, onRegister, showRegisterModal, setShowRegisterModal }) {
  const [showDailyModal, setShowDailyModal] = useState(false);
  return (
    <main className="landing">
      <PublicHeader onLogin={onLogin} />
      <Hero onStart={onStart} onOpenDaily={() => setShowDailyModal(true)} />
      <AstroGuidancePreview />
      <section className="white-section intro-section" id="about">
        <div className="section-head">
          <span className="eyebrow-light">Private life review</span>
          <h2>Start with what already happened.</h2>
          <p>Before asking you to believe anything about the future, Your Good Time begins with your past. Enter your birth details and review the reading inside your private account.</p>
        </div>
        <div className="value-grid">
          <InfoCard icon={<Lock />} title="No life story asked" text="We do not ask what happened in your life. You only submit your birth details." />
          <InfoCard icon={<Eye />} title="Review your past first" text="Your first experience focuses on your past, so you can judge the relevance yourself." />
          <InfoCard icon={<ShieldCheck />} title="Private account access" text="Your reading, appointments and notifications stay inside your login area." />
        </div>
      </section>
      <HomeInfoShowcase />
      <TempleInsightSection />
      <AstroKnowledgeSection />
      <LifeAreasSection onStart={onStart} />
      {showRegisterModal && (
        <RegisterFlowModal
          onClose={() => setShowRegisterModal(false)}
          onComplete={(profile) => {
            setShowRegisterModal(false);
            onRegister(profile);
          }}
        />
      )}
      {showDailyModal && <AstrologerTodayModal onClose={() => setShowDailyModal(false)} />}
      <PublicFooter />
    </main>
  );
}

function PublicHeader({ onLogin }) {
  return (
    <header className="public-header">
      <button className="brand-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="brand-orb"><Gem size={20} /></span>
        <span>Your Good Time</span>
      </button>
      <nav className="desktop-public-nav">
        <a href="#about">How it works</a>
        <button onClick={onLogin}>Login</button>
      </nav>
    </header>
  );
}

function Hero({ onStart, onOpenDaily }) {
  const [birthForm, setBirthForm] = useState({ name: '', dob: '', time: '', place: '' });

  const stars = useMemo(() => Array.from({ length: 58 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    top: `${(i * 61) % 100}%`,
    size: `${1 + (i % 3) * 0.45}px`,
    delay: `${(i % 9) * 0.35}s`,
  })), []);

  const shootingStars = useMemo(() => Array.from({ length: 3 }, (_, i) => ({
    id: i,
    top: `${22 + i * 18}%`,
    delay: `${i * 4.8}s`,
  })), []);

  return (
    <section className="astro-hero centered-astro-hero">
      <div className="astro-bg-zoom" aria-hidden="true" />
      <div className="shape-cut shape-cut-blue" aria-hidden="true" />
      <div className="shape-cut shape-cut-gold" aria-hidden="true" />

      <div className="starfield">
        {stars.map((s) => <i key={s.id} style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }} />)}
      </div>
      <div className="shooting-stars" aria-hidden="true">
        {shootingStars.map((s) => <span key={s.id} style={{ top: s.top, animationDelay: s.delay }} />)}
      </div>

      <span className="planet planet-one" />
      <span className="planet planet-two" />
      <span className="planet planet-three" />
      <span className="planet planet-four" />
      <span className="planet planet-five" />

      <div className="center-hero-shell">
        <div className="hero-content center-hero-content">
          <span className="hero-kicker">Free Past Reading Begins With Your Birth Details</span>
          <h1 className="hero-title-animate">
            Your Past Has A Message.
            <span>Enter Your Details To See What Life Already Revealed.</span>
          </h1>

          <div className="interest-rotator" aria-live="polite">
            <span>See the turning points that shaped your last 10 years.</span>
            <span>Check whether your birth timing matches your real life events.</span>
            <span>Understand why certain phases repeated in your life.</span>
            <span>Start with your past first. Then decide about your future.</span>
          </div>

          <p className="hero-subtitle">
            Give your name, date of birth, time and birth place. We will create your private account and show your past reading first.
          </p>

          <div className="birth-mini-form wide-birth-form">
            <label>
              <span>Name</span>
              <input type="text" placeholder="Your name" value={birthForm.name} onChange={(event) => setBirthForm({ ...birthForm, name: event.target.value })} />
            </label>
            <label>
              <span>Date of Birth</span>
              <input type="date" value={birthForm.dob} onChange={(event) => setBirthForm({ ...birthForm, dob: event.target.value })} />
            </label>
            <label>
              <span>Time</span>
              <input type="time" value={birthForm.time} onChange={(event) => setBirthForm({ ...birthForm, time: event.target.value })} />
            </label>
            <label>
              <span>Birth Place</span>
              <input type="text" placeholder="City" value={birthForm.place} onChange={(event) => setBirthForm({ ...birthForm, place: event.target.value })} />
            </label>
            <button type="button" onClick={onStart}>See My Past Reading</button>
          </div>

          <p className="hero-trust-line">
            Free past analysis - No card required - Private and confidential
          </p>
        </div>
      </div>

      <button className="astrologer-bottom-badge with-photo modern-astrologer-pill" type="button" onClick={onOpenDaily}>
        <span className="badge-photo-wrap video-pulse-wrap">
          <img src={astrologerPhoto} alt="Astrologer" />
        </span>
        <span className="badge-copy">
          <strong>Today's Astrologer Speaks</strong>
          <small>Watch today's guidance</small>
        </span>
        <span className="badge-arrow"><ChevronRight size={18} /></span>
      </button>

      <button className="hero-bottom-menu" type="button" aria-label="Open menu">
        <span />
        <span />
        <span />
      </button>
    </section>
  );
}




function AstroGuidancePreview() {
  const items = [
    { icon: <Sun size={24} />, title: 'Today\'s Panchang', text: 'A simple daily note for tithi, nakshatra and timing awareness.' },
    { icon: <MoonStar size={24} />, title: 'Moon sign mood', text: 'Understand how the current moon influence may affect focus and emotions.' },
    { icon: <TrendingUp size={24} />, title: 'Good time window', text: 'Highlight useful time periods for decisions, planning and personal discipline.' },
    { icon: <Flower2 size={24} />, title: 'Daily guidance', text: 'A positive spiritual thought to help users return and stay engaged.' },
  ];
  return (
    <section className="white-section astro-preview-section" id="astrologer-speaks">
      <div className="astro-preview-head">
        <span className="eyebrow-light">Astro guidance</span>
        <h2>Useful daily astrology information before you begin.</h2>
        <p>Keep the home page engaging with light, helpful information that feels premium and trustworthy — without showing another video block below the hero.</p>
      </div>
      <div className="astro-preview-grid">
        {items.map((item, index) => (
          <article className={`astro-preview-card preview-${index + 1}`} key={item.title}>
            <span className="astro-preview-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AstrologerSpeaksToday() {
  return (
    <section className="white-section astrologer-today-section" id="astrologer-speaks">
      <div className="today-shell">
        <div className="today-copy">
          <span className="eyebrow-light">Astrologer speaks today</span>
          <h2>Start your day with one useful astro insight.</h2>
          <p>Watch a short daily guidance message before you begin your private past reading. This section can be updated every day with the astrologer’s latest thought, timing guidance, or spiritual note.</p>
          <div className="today-points">
            <span><Sun size={18}/> Today’s energy</span>
            <span><MoonStar size={18}/> Moon influence</span>
            <span><Sparkles size={18}/> Guidance for decisions</span>
          </div>
        </div>
        <article className="today-video-card astrologer-photo-card">
          <img src={astrologerPhoto} alt="Astrologer speaking today" />
          <div className="video-photo-shade" />
          <div className="video-topline"><span>Today’s short guidance</span><em>3 min</em></div>
          <button className="video-play-btn" aria-label="Play astrologer speaks today"><span>▶</span></button>
          <div className="video-bottom-copy">
            <strong>What should you notice today?</strong>
            <small>Daily insight • Timing • Positive direction</small>
          </div>
        </article>
      </div>
    </section>
  );
}


function AstrologerTodayModal({ onClose }) {
  return (
    <div className="daily-modal-backdrop" role="dialog" aria-modal="true">
      <button className="daily-modal-close" onClick={onClose} aria-label="Close"><X size={22} /></button>
      <div className="daily-modal-stars"><span/><span/><span/><span/><span/></div>
      <section className="daily-modal-shell">
        <div className="daily-modal-copy">
          <span className="modal-kicker">Astrologer speak today</span>
          <h2>One thought for your day</h2>
          <p>A short daily guidance area can be used for the product owner’s message, auspicious timing note, or a simple spiritual direction for users before they begin their private reading.</p>
          <div className="daily-modal-tags">
            <span><Sun size={16}/> Daily energy</span>
            <span><MoonStar size={16}/> Moon influence</span>
            <span><Sparkles size={16}/> Decision clarity</span>
          </div>
        </div>
        <article className="daily-video-stage astrologer-modal-stage autoplay-stage">
          <video
            className="astrologer-speaking-video"
            autoPlay
            muted
            loop
            playsInline
            poster={astrologerPhoto}
          >
            <source src="/videos/astrologer-speaking.mp4" type="video/mp4" />
          </video>
          <div className="modal-photo-shade" />
          <button className="large-play sound-hint" aria-label="Tap to hear sound">🔊</button>
          <div className="daily-video-caption">
            <strong>Today’s guidance</strong>
            <span>Auto-playing preview. Add your MP4 at public/videos/astrologer-speaking.mp4.</span>
          </div>
        </article>
      </section>
    </div>
  );
}

function LoginPage({ onBack, onSuccess }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter email and password.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      onSuccess({
        name: 'Venkat',
        phone: '+91 98765 43210',
        email: form.email,
        dob: '1992-10-25',
        time: '14:30',
        place: 'Chennai, Tamil Nadu',
      });
    }, 1300);
  };

  return (
    <main className="login-page">
      <div className="login-stars"><i/><i/><i/><i/><i/></div>
      <button className="login-back" onClick={onBack}>← Back to home</button>
      <section className="login-shell">
        <div className="login-story-panel">
          <span className="login-logo"><Gem size={26}/></span>
          <span className="login-kicker">Your Good Time</span>
          <h1>Welcome back to your private astrology space.</h1>
          <p>Continue your past reading, check future prediction access, view appointment updates and keep your account protected.</p>
          <div className="login-benefits">
            <span><ShieldCheck size={18}/> Private access</span>
            <span><Bell size={18}/> Appointment alerts</span>
            <span><Sparkles size={18}/> Future prediction</span>
          </div>
        </div>

        <form className="login-card" onSubmit={submit}>
          <div className="login-card-head">
            <span className="login-orb"><UserRound size={24}/></span>
            <div>
              <h2>Login</h2>
              <p>Enter your registered email and password.</p>
            </div>
          </div>

          <label>Email address
            <div className="login-input-wrap"><Mail size={18}/><input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" /></div>
          </label>
          <label>Password
            <div className="login-input-wrap"><Lock size={18}/><input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} placeholder="Enter password" /></div>
          </label>

          <div className="login-row">
            <label className="remember"><input type="checkbox" /> Remember me</label>
            <button type="button">Forgot password?</button>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button className="login-submit" type="submit" disabled={loading}>
            {loading ? <><span className="btn-spinner"/> Opening dashboard...</> : <>Login to Dashboard <ChevronRight size={18}/></>}
          </button>

          <small className="login-note">This is frontend demo login. Backend authentication can be connected later.</small>
        </form>
      </section>
    </main>
  );
}

function RegisterFlowModal({ onClose, onComplete }) {
  const [step, setStep] = useState('details');
  const [form, setForm] = useState({ name: '', phone: '', email: '', dob: '', time: '', place: '', otp: '' });
  const [msg, setMsg] = useState('');

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  const submitDetails = (e) => {
    e.preventDefault();
    const required = ['name', 'phone', 'email', 'dob', 'time', 'place'];
    if (required.some((key) => !form[key].trim())) {
      setMsg('Please complete all details to continue.');
      return;
    }
    setMsg('');
    setStep('otp');
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    if (form.otp.trim().length < 4) {
      setMsg('Please enter the OTP to verify your account.');
      return;
    }
    setMsg('');
    setStep('preparing');
    setTimeout(() => onComplete(form), 2600);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="glassy-modal">
        <button className="modal-x" onClick={onClose} aria-label="Close"><X size={18} /></button>
        {step === 'details' && (
          <form className="modal-form" onSubmit={submitDetails}>
            <span className="modal-kicker">Private access</span>
            <h2>See your past reading</h2>
            <p className="modal-sub">No payment. No card details. Your details are 100% confidential.</p>
            <div className="modal-grid">
              <label>Full name<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Enter your full name" /></label>
              <label>Phone number<input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="Mobile number" /></label>
              <label>Email address<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="Email for login" /></label>
              <label>Date of birth<input type="date" value={form.dob} onChange={(e) => update('dob', e.target.value)} /></label>
              <label>Time of birth<input type="time" value={form.time} onChange={(e) => update('time', e.target.value)} /></label>
              <label>Place of birth<input value={form.place} onChange={(e) => update('place', e.target.value)} placeholder="City, State, Country" /></label>
            </div>
            {msg && <p className="modal-error">{msg}</p>}
            <button className="glow-btn modal-submit" type="submit">Continue to OTP <ChevronRight size={18} /></button>
            <small className="modal-safe"><ShieldCheck size={14}/> 100% confidential. Absolutely free to begin.</small>
          </form>
        )}
        {step === 'otp' && (
          <form className="otp-stage" onSubmit={verifyOtp}>
            <span className="otp-icon"><Mail size={28} /></span>
            <h2>Verify your access</h2>
            <p>Enter the OTP sent to your phone/email to secure your private account.</p>
            <input value={form.otp} onChange={(e) => update('otp', e.target.value)} placeholder="Enter OTP" inputMode="numeric" maxLength="6" />
            {msg && <p className="modal-error">{msg}</p>}
            <button className="glow-btn modal-submit" type="submit">Verify & Prepare Account</button>
          </form>
        )}
        {step === 'preparing' && (
          <div className="preparing-stage">
            <div className="account-loader"><span /><span /><span /></div>
            <h2>Your personal account is being prepared</h2>
            <p>Setting up your private past reading area, future prediction access and appointment dashboard.</p>
            <div className="progress-line"><i /></div>
          </div>
        )}
      </div>
    </div>
  );
}

function HomeInfoShowcase() {
  return (
    <section className="white-section home-info-showcase">
      <div className="section-head compact-head">
        <span className="eyebrow-light">What happens after you begin?</span>
        <h2>A simple, private and guided experience.</h2>
      </div>
      <div className="color-info-grid">
        <article className="color-info-card orange-card"><Gift size={28}/><h3>Start without payment</h3><p>No card details, no hidden payment, no commitment to begin your private past reading.</p></article>
        <article className="color-info-card blue-card"><ShieldCheck size={28}/><h3>Confidential by design</h3><p>Your name, contact and birth details stay inside your personal account access flow.</p></article>
        <article className="color-info-card yellow-card"><Lock size={28}/><h3>OTP secured access</h3><p>Verify with OTP before your account is prepared, so your reading remains private.</p></article>
        <article className="color-info-card sky-card"><Sparkles size={28}/><h3>Continue from dashboard</h3><p>Track My Past, Know Future, appointments and notifications from separate clean pages.</p></article>
      </div>
    </section>
  );
}

function TempleInsightSection() {
  return (
    <section className="white-section temple-section" id="temple-insight">
      <div className="temple-story-card">
        <div className="temple-symbol"><Gem size={26} /></div>
        <div>
          <span className="eyebrow-light">How the reading begins</span>
          <h2>Your birth date, time and place create the starting point.</h2>
          <p>The system begins with the details you were born with. From there, your private account is prepared so you can review your past first, then decide whether to continue further.</p>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, text }) {
  return <article className="info-card"><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>;
}

function AstroKnowledgeSection() {
  const items = [
    { title: 'Date of birth', text: 'Helps identify your natural life rhythm, major phases and timing patterns.' },
    { title: 'Time of birth', text: 'Adds precision to the reading and helps separate one person’s path from another.' },
    { title: 'Place of birth', text: 'Connects the reading with the location and time zone of your birth moment.' },
  ];

  return (
    <section className="white-section astro-knowledge-section">
      <div className="knowledge-shell">
        <div className="knowledge-copy">
          <span className="eyebrow-light">Why these details matter</span>
          <h2>Small birth details can open a deeper life review.</h2>
          <p>Astrology starts from the exact moment and place of birth. Your Good Time uses this as the starting point to prepare your private past reading and guide the next steps inside your account.</p>
        </div>
        <div className="knowledge-cards">
          {items.map((item, index) => (
            <article key={item.title} className={`knowledge-card k-${index + 1}`}>
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LifeAreasSection({ onStart }) {
  const areas = [
    ['Career direction', 'Understand important shifts, growth periods and decision windows.'],
    ['Money flow', 'See how financial confidence, pressure and opportunity may appear in life phases.'],
    ['Family & relationships', 'Review emotional patterns, support systems and relationship timing.'],
    ['Health & energy', 'Notice phases where discipline, rest and balance may matter more.'],
    ['Travel & relocation', 'Explore indications around movement, distance and new environments.'],
    ['Spiritual guidance', 'Know when remedies, temple visits or personal discipline may be suggested.'],
  ];

  return (
    <section className="white-section life-areas-section">
      <div className="section-head compact-head">
        <span className="eyebrow-light">What you can explore</span>
        <h2>Useful areas covered inside your journey.</h2>
        <p>Start free with your past review. After that, your account gives access to future prediction and appointment options when you choose to continue.</p>
      </div>
      <div className="life-area-grid">
        {areas.map(([title, text], index) => (
          <article key={title} className={`life-area-card area-${index + 1}`}>
            <span>{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="home-final-cta">
        <div>
          <strong>Ready to begin?</strong>
          <span>No payment needed. No card details required. Your details stay 100% confidential.</span>
        </div>
        <button className="glow-btn" onClick={onStart}>See My Past <ChevronRight size={18}/></button>
      </div>
    </section>
  );
}

function RegisterPage({ onRegister }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', dob: '', time: '', place: '' });
  const [msg, setMsg] = useState('');

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const submit = (e) => {
    e.preventDefault();
    if (Object.values(form).some((v) => !v.trim())) {
      setMsg('Please complete all fields to create your account.');
      return;
    }
    onRegister(form);
  };

  return (
    <section className="white-section register-section">
      <div className="register-shell">
        <div className="register-copy">
          <span className="eyebrow-light">Step 1</span>
          <h2>Create your private access.</h2>
          <p>These details help prepare your account and keep your reading accessible whenever you return.</p>
          <div className="mini-points"><span>✓ Past reading access</span><span>✓ Future prediction option</span><span>✓ Appointment notifications</span></div>
        </div>
        <form className="register-form" onSubmit={submit}>
          <label>Full name<input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Enter your name" /></label>
          <label>Phone number<input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="Mobile number" /></label>
          <label>Email address<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="Email for login" /></label>
          <label>Date of birth<input type="date" value={form.dob} onChange={(e) => update('dob', e.target.value)} /></label>
          <label>Time of birth<input type="time" value={form.time} onChange={(e) => update('time', e.target.value)} /></label>
          <label>Place of birth<input value={form.place} onChange={(e) => update('place', e.target.value)} placeholder="City, State, Country" /></label>
          {msg && <p className="form-msg">{msg}</p>}
          <button className="glow-btn form-submit" type="submit">Create Account & Continue</button>
        </form>
      </div>
    </section>
  );
}

function AccountApp({ user, setUser, view, setView, goHome }) {
  const profile = user || { name: 'Guest User', phone: '+91 98765 43210', email: 'guest@example.com', dob: '1992-10-25', time: '14:30', place: 'Chennai, Tamil Nadu' };
  const notifications = [
    'Your past reading preparation is in progress.',
    'Appointment slot updates will appear here after confirmation.',
    'Future prediction access is available for ₹600.',
  ];

  const logout = () => { setUser(null); goHome(); };

  return (
    <div className="account-app reference-dashboard-theme">
      <aside className="account-sidebar reference-sidebar">
        <div className="side-brand reference-side-brand">
          <span className="new-logo-mark"><Gem size={24} /></span>
          <div><strong>Your Good Time</strong><small>Know Your Time. Shape Your Life.</small></div>
        </div>
        <nav>
          <NavButton active={view === 'dashboard'} onClick={() => setView('dashboard')} icon={<Home />} label="Dashboard" />
          <NavButton active={view === 'past'} onClick={() => setView('past')} icon={<Eye />} label="My Past" />
          <NavButton active={view === 'future'} onClick={() => setView('future')} icon={<Sparkles />} label="Know Future" />
          <NavButton active={view === 'appointment'} onClick={() => setView('appointment')} icon={<CalendarClock />} label="Appointment" />
          <NavButton active={view === 'notifications'} onClick={() => setView('notifications')} icon={<Bell />} label="Notifications" badge="3" />
          <NavButton active={view === 'account'} onClick={() => setView('account')} icon={<UserRound />} label="My Account" />
        </nav>
        <div className="sidebar-cosmic-art"><span/><i/><b/></div>
      </aside>
      <main className="account-content reference-account-content">
        <AccountTopbar profile={profile} logout={logout} />
        {view === 'dashboard' && <Dashboard profile={profile} setView={setView} notifications={notifications} />}
        {view === 'past' && <PastPage />}
        {view === 'future' && <FuturePage />}
        {view === 'appointment' && <AppointmentPage />}
        {view === 'notifications' && <NotificationsPage notifications={notifications} />}
        {view === 'account' && <AccountSettings profile={profile} logout={logout} />}
        <AccountFooter />
      </main>
      <MobileNav view={view} setView={setView} />
    </div>
  );
}

function AccountTopbar({ profile, logout }) {
  return (
    <header className="account-topbar reference-topbar">
      <div className="top-welcome"><strong>Welcome, {profile.name.split(' ')[0]} 👋</strong><span>Track your past reading, future prediction, appointment status and account notifications.</span></div>
      <div className="top-actions"><button className="how-btn"><CircleHelp size={18}/> How it works</button><button className="avatar-btn"><UserRound size={22}/><span>{profile.name.split(' ')[0]}</span><ChevronRight size={16}/></button></div>
    </header>
  );
}

function NavButton({ active, onClick, icon, label, badge }) {
  return <button className={active ? 'active' : ''} onClick={onClick}>{React.cloneElement(icon, { size: 20 })}<span>{label}</span>{badge && <em>{badge}</em>}</button>;
}

function Dashboard({ profile, setView, notifications }) {
  return (
    <section className="dashboard-reference fade-in">
      <div className="dashboard-main-row">
        <article className="reference-feature-card my-past-reference" onClick={() => setView('past')}>
          <div className="feature-copy">
            <span className="white-pill">Preparing</span>
            <h2>My Past</h2>
            <p>We are preparing your past reading. Please wait a moment...</p>
            <div className="thin-rule" />
            <div className="prep-status"><span/> Preparing your past reading</div>
            <button className="outline-orange">View Progress <ChevronRight size={16}/></button>
          </div>
          <div className="hourglass-system" aria-hidden="true">
            <div className="zodiac-ring ring-one" />
            <div className="zodiac-ring ring-two" />
            <div className="hourglass-core">⌛</div>
            <i className="planet-dot dot-a"/><i className="planet-dot dot-b"/><i className="planet-dot dot-c"/>
          </div>
        </article>
        <article className="reference-feature-card know-future-reference" onClick={() => setView('future')}>
          <div className="feature-copy">
            <span className="blue-pill">Explore</span>
            <h2>Know Future</h2>
            <p>Explore future prediction across important life areas.</p>
            <div className="thin-rule blue" />
            <div className="future-note"><span/> Accurate insights • Detailed guidance</div>
            <button className="outline-blue">Explore Now <ChevronRight size={16}/></button>
          </div>
          <div className="crystal-system" aria-hidden="true">
            <div className="crystal-orbit"><span/><span/><span/><span/><span/></div>
            <div className="crystal-ball"><Sparkles size={36}/></div>
          </div>
        </article>
      </div>

      <div className="quick-action-rail">
        <QuickAction icon={<CalendarClock/>} title="Book" second="Appointment" onClick={() => setView('appointment')} />
        <QuickAction icon={<MessageCircle/>} title="Chat with" second="Astrologer" onClick={() => setView('appointment')} />
        <QuickAction icon={<FileText/>} title="Reading" second="History" onClick={() => setView('past')} />
        <QuickAction icon={<Bell/>} title="Notifications" badge="3" onClick={() => setView('notifications')} />
      </div>

      <div className="insight-head"><div><Sparkles size={20}/><h3>Astro Insights</h3><span>Daily guidance to inspire your journey</span></div><button>View All <ChevronRight size={16}/></button></div>
      <div className="astro-insights-grid">
        <InsightCard tone="sun" icon={<Sun/>} title="Today's Panchang" text="Check today's tithi, nakshatra, yoga and karana" action="View Panchang" />
        <InsightCard tone="moon" icon={<MoonStar/>} title="Moon Sign Insight" text="Know how the current moon influences your emotions" action="View Insight" />
        <InsightCard tone="green" icon={<TrendingUp/>} title="Auspicious Times" text="Find the best times for important activities today" action="View Timings" />
        <InsightCard tone="purple" icon={<Flower2/>} title="Daily Guidance" text="A positive thought to guide your day" action="Read Now" />
      </div>
    </section>
  );
}

function QuickAction({ icon, title, second, badge, onClick }) {
  return <button className="quick-action-item" onClick={onClick}><span>{React.cloneElement(icon, { size: 24 })}</span><strong>{title}{second && <><br/>{second}</>}</strong>{badge && <em>{badge}</em>}<ChevronRight size={18}/></button>;
}

function InsightCard({ icon, title, text, action, tone }) {
  return <article className={`insight-card ${tone}`}><span>{React.cloneElement(icon, { size: 34 })}</span><div><h4>{title}</h4><p>{text}</p><button>{action} <ChevronRight size={14}/></button></div></article>;
}

function PastPage() {
  return (
    <section className="page-view fade-in">
      <div className="page-title"><span>Primary</span><h1>My Past Reading</h1><p>Your past reading is being prepared. Once ready, it will appear here inside your account.</p></div>
      <div className="past-hero-panel">
        <div className="countdown-circle"><strong>02:18:42</strong><span>Estimated preparation</span></div>
        <div><span className="tag preparing">Preparing</span><h2>Your past review is in progress</h2><p>The team is preparing your reading from the submitted birth details. You will see the completed result here when it is ready.</p><button className="blue-btn">Notify Me When Ready</button></div>
      </div>
    </section>
  );
}

function FuturePage() {
  return (
    <section className="page-view fade-in">
      <div className="future-reveal-card">
        <span className="future-orb"><WandSparkles size={34}/></span>
        <span className="eyebrow-light">Premium reveal</span>
        <h1>Know Your Future</h1>
        <p>Open a focused future prediction that highlights the areas most relevant to your life — career, finance, family, health, travel, decisions and timing.</p>
        <div className="price-line"><strong>₹600</strong><span>One future prediction access</span></div>
        <button className="glow-btn">Proceed to Payment</button>
      </div>
    </section>
  );
}

function AppointmentPage() {
  const [selected, setSelected] = useState(consultationOptions.slice(0, 3));
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const toggle = (item) => setSelected((old) => old.includes(item) ? old.filter((x) => x !== item) : [...old, item]);
  const canProceed = selected.length >= 3 && date && time;

  return (
    <section className="page-view fade-in">
      <div className="page-title"><span>Direct consulting</span><h1>Book Appointment</h1><p>Choose your preferred date/time and select at least three consultation areas. The offline team will allot the final slot and notify you in the dashboard.</p></div>
      <div className="appointment-layout">
        <div className="appointment-form-card">
          <div className="date-row"><label>Preferred date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label><label>Preferred time<input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label></div>
          <h3>Select minimum 3 consultation areas</h3>
          <div className="option-list">{consultationOptions.map((item) => <button key={item} className={selected.includes(item) ? 'selected' : ''} onClick={() => toggle(item)}><span>{item}</span><em>{selected.includes(item) ? 'Selected' : 'Choose'}</em></button>)}</div>
        </div>
        <aside className="payment-summary"><span className="tag">Appointment fee</span><strong>₹20,000</strong><p>{selected.length} selected. Final appointment slot will be allotted by the offline team after payment.</p><button className="glow-btn" disabled={!canProceed}>Proceed to Payment</button>{!canProceed && <small>Select date, time and minimum 3 options.</small>}</aside>
      </div>
    </section>
  );
}

function NotificationsPage({ notifications }) {
  return <section className="page-view fade-in"><div className="page-title"><span>Updates</span><h1>Notifications</h1><p>Important status updates and upcoming appointment allotments will appear here.</p></div><div className="notification-list">{notifications.map((n, i) => <div key={n}><Bell size={18}/><p>{n}</p><span>{i === 0 ? 'Now' : 'Pending'}</span></div>)}</div></section>;
}

function AccountSettings({ profile, logout }) {
  return <section className="page-view fade-in"><div className="page-title"><span>Settings</span><h1>My Account</h1><p>Manage login details and account access.</p></div><div className="settings-grid"><div className="settings-card"><UserRound/><h3>Profile</h3><p>{profile.name}<br />{profile.email}<br />{profile.phone}</p></div><div className="settings-card"><KeyRound/><h3>Change Password</h3><p>Update your login password securely.</p><button className="blue-btn">Change Password</button></div><div className="settings-card"><LogOut/><h3>Sign Out</h3><p>End this session and return to the public page.</p><button className="ghost-danger" onClick={logout}>Sign Out</button></div></div></section>;
}

function MobileNav({ view, setView }) {
  const items = [['dashboard', Home, 'Home'], ['past', Eye, 'Past'], ['future', Sparkles, 'Future'], ['appointment', CalendarClock, 'Book'], ['notifications', Bell, 'Alerts']];
  return <nav className="mobile-nav">{items.map(([key, Icon, label]) => <button key={key} className={view === key ? 'active' : ''} onClick={() => setView(key)}><Icon size={19}/><span>{label}</span></button>)}</nav>;
}

function AccountFooter() { return <footer className="account-footer"><strong>Your Good Time</strong><span>Private reading • Future prediction ₹600 • Appointment support</span></footer>; }
function PublicFooter() { return <footer className="public-footer"><strong>Your Good Time</strong><span>Privacy Policy · Terms · Contact</span></footer>; }

createRoot(document.getElementById('root')).render(<App />);
