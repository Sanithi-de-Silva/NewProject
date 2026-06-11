import { useState } from "react";
import "./SignUp.css";

const IconEye = ({ open }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {open ? (<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>) : (<><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>)}
  </svg>
);
const IconUser = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>);
const IconMail = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>);
const IconLock = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>);
const IconPhone = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>);
const IconGlobe = () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>);

const GoogleIcon = () => (<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#4285F4" d="M46.145 24.5c0-1.54-.14-3.02-.4-4.44H24v8.4h12.44c-.54 2.9-2.18 5.36-4.64 7v5.82h7.5c4.38-4.04 6.85-10 6.85-16.78z"/><path fill="#34A853" d="M24 47c6.24 0 11.47-2.07 15.3-5.62l-7.5-5.82c-2.08 1.39-4.74 2.21-7.8 2.21-6 0-11.08-4.05-12.9-9.5H3.4v6.01C7.22 41.98 15.02 47 24 47z"/><path fill="#FBBC05" d="M11.94 28.27A13.9 13.9 0 0 1 11.44 24c0-1.49.26-2.94.5-4.27v-6.01H3.4A23.96 23.96 0 0 0 0 24c0 3.87.93 7.54 2.56 10.77l9.38-6.5z"/><path fill="#EA4335" d="M24 9.5c3.38 0 6.41 1.16 8.8 3.44l6.6-6.6C35.46 2.64 30.23.5 24 .5 15.02.5 7.22 5.52 3.4 13.27l8.5 6.46C13.92 13.55 18.98 9.5 24 9.5z"/></svg>);
const FacebookIcon = () => (<svg viewBox="0 0 48 48" width="18" height="18"><circle cx="24" cy="24" r="20" fill="#1877F2"/><path fill="#fff" d="M27.5 25.5h3l.5-4h-3.5v-2c0-1.1.5-2 2-2H31v-3.5s-1.4-.2-2.7-.2c-2.8 0-4.8 1.7-4.8 4.8V21.5H20v4h3.5V36h4V25.5z"/></svg>);
const AppleIcon = () => (<svg viewBox="0 0 48 48" width="18" height="18"><path fill="#fff" d="M32.24 25.6c-.04-4.28 3.5-6.34 3.66-6.44-2-2.9-5.1-3.3-6.2-3.34-2.62-.27-5.14 1.56-6.48 1.56-1.36 0-3.42-1.52-5.64-1.48-2.88.04-5.54 1.7-7.02 4.3-3 5.2-.78 12.9 2.16 17.12 1.44 2.08 3.14 4.4 5.38 4.32 2.16-.08 2.98-1.4 5.6-1.4 2.6 0 3.36 1.4 5.64 1.36 2.32-.04 3.8-2.1 5.22-4.2 1.64-2.4 2.32-4.74 2.36-4.86-.06-.02-4.64-1.78-4.68-7.04zM28 13.8c1.2-1.46 2-3.48 1.78-5.5-1.72.08-3.8 1.16-5.02 2.6-1.1 1.28-2.08 3.32-1.82 5.28 1.92.14 3.88-.98 5.06-2.38z"/></svg>);

function getStrength(pw) {
  if (!pw) return { score: 0, label: "", color: "" };
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { label: "", color: "" },
    { label: "Weak", color: "#ef4444" },
    { label: "Fair", color: "#f59e0b" },
    { label: "Good", color: "#10b981" },
    { label: "Strong", color: "#2d6a4f" },
  ];
  return { ...map[s], score: s };
}

const SPOTS = [
  { icon: "🐘", name: "Yala National Park", region: "Southern Province", badge: "Wildlife", badgeClass: "badge-wild" },
  { icon: "🏛️", name: "Sigiriya Rock Fortress", region: "Central Province", badge: "UNESCO", badgeClass: "badge-cult" },
  { icon: "🌊", name: "Mirissa Beach", region: "Southern Coast", badge: "Whale Watch", badgeClass: "badge-coast" },
  { icon: "🍃", name: "Ella & Nine Arches", region: "Uva Province", badge: "Scenic", badgeClass: "badge-scenic" },
];

const NATIONALITIES = ["United Kingdom","United States","Germany","France","Australia","China","Japan","India","Canada","Netherlands","Switzerland","Italy","Spain","South Korea","Singapore","Other"];

export default function SignUp() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", nationality: "", phone: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const strength = getStrength(form.password);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "Required";
    if (!form.lastName.trim()) errs.lastName = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email address";
    if (!form.nationality) errs.nationality = "Please select your nationality";
    if (form.password.length < 8) errs.password = "Minimum 8 characters required";
    if (form.password !== form.confirm) errs.confirm = "Passwords don't match";
    if (!agreed) errs.agreed = "Please accept the terms to continue";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="success-page">
        <div className="success-card">
          <div className="success-icon">🌿</div>
          <h2>Ayubowan, {form.firstName}!</h2>
          <p>"Ayubowan" means "May you live long" in Sinhala — our warmest Sri Lankan welcome to you.</p>
          <p style={{marginTop:"0.5rem"}}>Your Ceylon Trails account is ready. Start browsing local guides and discover the Pearl of the Indian Ocean.</p>
          <button className="success-btn" onClick={() => setSubmitted(false)}>Back to Sign Up</button>
        </div>
      </div>
    );
  }

  return (
    <div className="signup-page">
      {/* LEFT PANEL */}
      <div className="left-panel">
        <div className="lp-decorations">
          <div className="lp-circle lp-circle-1" />
          <div className="lp-circle lp-circle-2" />
        </div>
        <div className="left-inner">
          <div className="brand">
            <div className="brand-leaf">🌿</div>
            <div className="brand-text">
              <span className="brand-name">Ceylon Trails</span>
              <span className="brand-tagline">Sri Lanka Travel Guides</span>
            </div>
          </div>

          <div className="hero">
            <h1>Discover <em>Sri Lanka</em><br />with a local guide.</h1>
            <p>From misty highland tea estates to ancient jungle temples — experience the Pearl of the Indian Ocean like a local, not a tourist.</p>
          </div>

          <div className="stats-bar">
            <div className="stat"><span className="stat-n">350+</span><span className="stat-l">Destinations</span></div>
            <div className="stat-div" />
            <div className="stat"><span className="stat-n">800+</span><span className="stat-l">Local Guides</span></div>
            <div className="stat-div" />
            <div className="stat"><span className="stat-n">4.9★</span><span className="stat-l">Rated</span></div>
          </div>

          <p className="spots-label">Popular destinations</p>
          <div className="spots">
            {SPOTS.map((s) => (
              <div className="spot" key={s.name}>
                <div className="spot-icon">{s.icon}</div>
                <div className="spot-info">
                  <span className="spot-name">{s.name}</span>
                  <span className="spot-region">{s.region}</span>
                </div>
                <span className={`spot-badge ${s.badgeClass}`}>{s.badge}</span>
              </div>
            ))}
          </div>

          <div className="guide-footer">
            <div className="guide-avatars">
              <div className="av av1">KP</div>
              <div className="av av2">NS</div>
              <div className="av av3">RJ</div>
              <div className="av av4">AM</div>
            </div>
            <p className="guide-footer-text"><strong>800+ certified local guides</strong> ready to show you the real Sri Lanka</p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <div className="form-wrapper">
          <div className="form-header">
            <h2>Plan your Sri Lanka adventure</h2>
            <p>Already have an account? <a href="#signin" className="link">Sign in</a></p>
          </div>

          <div className="social-row">
            <button type="button" className="social-btn"><GoogleIcon /><span>Google</span></button>
            <button type="button" className="social-btn"><FacebookIcon /><span>Facebook</span></button>
            <button type="button" className="social-btn apple-btn"><AppleIcon /><span>Apple</span></button>
          </div>

          <div className="divider"><hr /><span>or create account with email</span><hr /></div>

          <div className="nationality-note">
            <span>🌍</span>
            <p>Welcome! This platform is designed for international visitors. Your nationality helps us match you with the best local guide.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <div className={`input-wrap ${errors.firstName ? "err" : ""}`}>
                  <span className="inp-icon"><IconUser /></span>
                  <input id="firstName" name="firstName" type="text" placeholder="John" value={form.firstName} onChange={handleChange} autoComplete="given-name" />
                </div>
                {errors.firstName && <span className="err-msg">{errors.firstName}</span>}
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <div className={`input-wrap ${errors.lastName ? "err" : ""}`}>
                  <span className="inp-icon"><IconUser /></span>
                  <input id="lastName" name="lastName" type="text" placeholder="Smith" value={form.lastName} onChange={handleChange} autoComplete="family-name" />
                </div>
                {errors.lastName && <span className="err-msg">{errors.lastName}</span>}
              </div>

              <div className="field full">
                <label htmlFor="email">Email Address</label>
                <div className={`input-wrap ${errors.email ? "err" : ""}`}>
                  <span className="inp-icon"><IconMail /></span>
                  <input id="email" name="email" type="email" placeholder="john.smith@email.com" value={form.email} onChange={handleChange} autoComplete="email" />
                </div>
                {errors.email && <span className="err-msg">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="nationality">Nationality</label>
                <div className={`input-wrap ${errors.nationality ? "err" : ""}`}>
                  <span className="inp-icon"><IconGlobe /></span>
                  <select id="nationality" name="nationality" value={form.nationality} onChange={handleChange}>
                    <option value="">Select country</option>
                    {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                {errors.nationality && <span className="err-msg">{errors.nationality}</span>}
              </div>

              <div className="field">
                <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
                <div className="input-wrap">
                  <span className="inp-icon"><IconPhone /></span>
                  <input id="phone" name="phone" type="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={handleChange} autoComplete="tel" />
                </div>
              </div>

              <div className="field full">
                <label htmlFor="password">Password</label>
                <div className={`input-wrap ${errors.password ? "err" : ""}`}>
                  <span className="inp-icon"><IconLock /></span>
                  <input id="password" name="password" type={showPass ? "text" : "password"} placeholder="Create a secure password" value={form.password} onChange={handleChange} autoComplete="new-password" />
                  <button type="button" className="eye-btn" onClick={() => setShowPass(!showPass)} aria-label="Toggle password"><IconEye open={showPass} /></button>
                </div>
                {form.password && (
                  <div className="strength-wrap">
                    <div className="strength-segs">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="seg" style={{ background: i <= strength.score ? strength.color : "#e2e8f0" }} />
                      ))}
                    </div>
                    <span className="strength-label" style={{ color: strength.color }}>{strength.label}</span>
                  </div>
                )}
                {errors.password && <span className="err-msg">{errors.password}</span>}
              </div>

              <div className="field full">
                <label htmlFor="confirm">Confirm Password</label>
                <div className={`input-wrap ${errors.confirm ? "err" : ""}`}>
                  <span className="inp-icon"><IconLock /></span>
                  <input id="confirm" name="confirm" type={showConfirm ? "text" : "password"} placeholder="Re-enter your password" value={form.confirm} onChange={handleChange} autoComplete="new-password" />
                  <button type="button" className="eye-btn" onClick={() => setShowConfirm(!showConfirm)} aria-label="Toggle confirm password"><IconEye open={showConfirm} /></button>
                </div>
                {errors.confirm && <span className="err-msg">{errors.confirm}</span>}
              </div>
            </div>

            <div className="terms-row">
              <div className={`checkmark ${agreed ? "checked" : ""}`} onClick={() => { setAgreed(!agreed); setErrors({...errors, agreed: ""}); }} role="checkbox" aria-checked={agreed} tabIndex={0} onKeyDown={e => e.key === " " && setAgreed(!agreed)} />
              <p className="terms-text">I agree to the <a href="#terms" className="link">Terms of Service</a> and <a href="#privacy" className="link">Privacy Policy</a>. I understand guides are independent local professionals.</p>
            </div>
            {errors.agreed && <span className="err-msg" style={{marginBottom:"0.8rem",display:"block"}}>{errors.agreed}</span>}

            <button type="submit" className="submit-btn">Start Exploring Sri Lanka 🌿</button>
          </form>

          <p className="signin-footer">Already have an account? <a href="#signin" className="link">Sign in here</a></p>
        </div>
      </div>
    </div>
  );
}
