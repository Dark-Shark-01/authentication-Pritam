import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Fingerprint, LockKeyhole, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { useAuth } from '../auth/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import PasswordStrength from '../components/PasswordStrength.jsx';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const notify = useToast();
  const navigate = useNavigate();

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!username.trim()) nextErrors.username = 'Username is required.';
    if (!password) nextErrors.password = 'Password is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    window.setTimeout(() => {
      try {
        login(username, password, remember);
        notify(`Welcome back, ${username.trim()}!`);
        navigate('/dashboard', { replace: true });
      } catch (error) {
        setErrors({ form: error.message });
      } finally {
        setLoading(false);
      }
    }, 550);
  };

  return (
    <main className="auth-shell">
      <div className="auth-glow glow-one" /><div className="auth-glow glow-two" />
      <nav className="topbar"><a className="brand" href="/login"><span className="brand-mark"><Fingerprint size={21}/></span> vault<span className="brand-dot">.</span></a><span className="topbar-note"><span className="live-dot"/> Secure access portal</span></nav>
      <section className="auth-content">
        <div className="auth-copy">
          <div className="eyebrow"><Sparkles size={14}/> YOUR WORKSPACE, PROTECTED</div>
          <h1>Everything you need.<br/><span>One secure space.</span></h1>
          <p className="auth-description">A calmer, smarter way to manage your digital workspace. Sign in to pick up right where you left off.</p>
          <div className="feature-list">
            <div><span className="feature-icon"><ShieldCheck size={18}/></span><span><b>Secure by design</b><small>Session-aware access control</small></span></div>
            <div><span className="feature-icon"><LockKeyhole size={18}/></span><span><b>Your data stays yours</b><small>Simple, transparent session handling</small></span></div>
          </div>
          <div className="auth-quote"><div className="quote-avatars"><span>V</span><span>✓</span><span>+</span></div><p>Designed for focus. Built for confidence.</p></div>
        </div>
        <div className="login-card">
          <div className="card-heading"><div className="card-icon"><Fingerprint size={22}/></div><span className="secure-label"><span className="live-dot"/> ENCRYPTION SIMULATION</span></div>
          <h2>Welcome back</h2><p className="card-subtitle">Enter your details to access your workspace.</p>
          <form onSubmit={submit} noValidate>
            <label htmlFor="username">Username</label>
            <div className={`field ${errors.username ? 'field-error' : ''}`}><UserRound size={18}/><input id="username" value={username} onChange={e => {setUsername(e.target.value); setErrors(p => ({...p, username: '', form: ''}));}} placeholder="e.g. alexmorgan" autoComplete="username"/>{username && <span className="field-check">✓</span>}</div>
            {errors.username && <p className="error-text">{errors.username}</p>}
            <div className="password-label"><label htmlFor="password">Password</label><span className="hint">Keep it private</span></div>
            <div className={`field ${errors.password ? 'field-error' : ''}`}><LockKeyhole size={18}/><input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => {setPassword(e.target.value); setErrors(p => ({...p, password: '', form: ''}));}} placeholder="Enter your password" autoComplete="current-password"/><button type="button" className="icon-button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div>
            {errors.password && <p className="error-text">{errors.password}</p>}
            <PasswordStrength password={password}/>
            <div className="form-options"><label className="remember"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/><span className="custom-check"/>Remember me</label><span className="session-note"> {remember ? '7-day demo session' : 'Until tab closes'}</span></div>
            {errors.form && <p className="error-text">{errors.form}</p>}
            <button className="primary-button" type="submit" disabled={loading}>{loading ? <><span className="button-spinner"/> Signing you in…</> : <>Sign in to workspace <ArrowRight size={18}/></>}</button>
          </form>
          <div className="demo-note"><ShieldCheck size={15}/><span><b>Assignment demo:</b> use any non-empty username and password. No password is saved.</span></div>
          <p className="card-footer">Protected with a simulated token flow <span>•</span> v1.0</p>
        </div>
      </section>
      <footer className="auth-footer"><span>© 2026 Vault Workspace</span><span>Privacy-first by design <span className="footer-sep">·</span> Built for learning</span></footer>
    </main>
  );
}
