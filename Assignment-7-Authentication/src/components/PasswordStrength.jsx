import { useMemo } from 'react';

export function getPasswordStrength(password) {
  if (!password) return { score: 0, label: 'Not entered', tips: ['Enter a password to check its strength.'] };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const level = score <= 1 ? 1 : score <= 2 ? 2 : score <= 3 ? 3 : 4;
  const labels = ['', 'Weak', 'Medium', 'Strong', 'Very Strong'];
  const tips = [];
  if (password.length < 12) tips.push('Use at least 12 characters.');
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) tips.push('Mix uppercase and lowercase letters.');
  if (!/\d/.test(password)) tips.push('Add at least one number.');
  if (!/[^A-Za-z0-9]/.test(password)) tips.push('Add a special character (e.g. ! or #).');
  return { score: level, label: labels[level], tips: tips.slice(0, 2) };
}

export default function PasswordStrength({ password }) {
  const result = useMemo(() => getPasswordStrength(password), [password]);
  return (
    <div className="strength-wrap" aria-live="polite">
      <div className="strength-top"><span>Password strength</span><strong className={`strength-label strength-${result.score}`}>{result.label}</strong></div>
      <div className="strength-bars">{[1, 2, 3, 4].map(n => <span key={n} className={n <= result.score ? `filled strength-${result.score}` : ''} />)}</div>
      {password && <p className="strength-tip">{result.tips.length ? result.tips.join(' ') : 'Great password composition.'}</p>}
    </div>
  );
}
