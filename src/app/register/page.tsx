'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface RegisterForm { //this interface inside this file because it's unique and not reused
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<RegisterForm>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0); // 0..4
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (e.target.name === 'password') {
      setPasswordStrength(calcPasswordStrength(e.target.value));
    }
  };

  const calcPasswordStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const getUsers = (): { name?: string; email: string; password: string }[] => {
    try {
      const raw = localStorage.getItem('users');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveUsers = (users: { name?: string; email: string; password: string }[]) => {
    localStorage.setItem('users', JSON.stringify(users));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError('Todos los campos son obligatorios');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (!acceptTerms) {
      setError('Debes aceptar los términos y condiciones');
      return;
    }

    const users = getUsers();
    const exists = users.some(u => u.email.toLowerCase() === form.email.toLowerCase());
    if (exists) {
      setError('Ya existe una cuenta con ese correo');
      return;
    }

    users.push({ name: form.name, email: form.email, password: form.password });
    saveUsers(users);
    setSuccess('Registro exitoso. Redirigiendo a login...');
    setForm({ name: '', email: '', password: '', confirmPassword: '' });
    setAcceptTerms(false);
    setPasswordStrength(0);

    // redirect to login tab
    setTimeout(() => router.replace('/login?mode=login'), 900);
  };

  return (
    <main className="login-root">
      <div className="card">
        <div className="card-header">
          <div className="logo">RM</div>
          <h2>Crear cuenta</h2>
          <p className="subtitle">Regístrate para acceder al panel de personajes</p>
        </div>

        <form onSubmit={handleSubmit} className="form" noValidate>
          {error && <div className="alert error">{error}</div>}
          {success && <div className="alert success">{success}</div>}

          <label className="field">
            <span className="label-text">Nombre completo</span>
            <input
              type="text"
              name="name"
              placeholder="Tu nombre"
              value={form.name}
              onChange={handleChange}
              className="input"
              aria-required
            />
          </label>

          <label className="field">
            <span className="label-text">Correo electrónico</span>
            <input
              type="email"
              name="email"
              placeholder="tu@correo.com"
              value={form.email}
              onChange={handleChange}
              className="input"
              aria-required
            />
          </label>

          <label className="field">
            <span className="label-text">Contraseña</span>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              className="input"
              aria-required
            />
          </label>

          {/* strength meter */}
          <div className="strength">
            <div className="strength-bar" aria-hidden>
              <div
                className={`strength-fill s${passwordStrength}`}
                style={{ width: `${(passwordStrength / 4) * 100}%` }}
              />
            </div>
            <small className="strength-text">
              Strength: {['Very weak','Weak','Moderate','Strong','Very strong'][passwordStrength]}
            </small>
          </div>

          <label className="field">
            <span className="label-text">Confirmar contraseña</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Repite la contraseña"
              value={form.confirmPassword}
              onChange={handleChange}
              className="input"
              aria-required
            />
          </label>

          <label className="terms">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={e => setAcceptTerms(e.target.checked)}
            />
            <span>Acepto los términos y condiciones</span>
          </label>

          <button type="submit" className="submit">Crear cuenta</button>

          <div className="footer-note">
            <small>
              ¿Ya tienes cuenta?{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => router.replace('/login?mode=login')}
              >
                Ir a login
              </button>
            </small>
          </div>
        </form>
      </div>

      <style jsx>{`
        .login-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(180deg, #eef2ff 0%, #f8fafc 100%);
          padding: 24px;
        }
        .card {
          width: 100%;
          max-width: 520px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 12px 30px rgba(2,6,23,0.08);
          overflow: hidden;
        }
        .card-header {
          padding: 20px;
          text-align: center;
          border-bottom: 1px solid #eef2ff;
        }
        .logo {
          width: 56px;
          height: 56px;
          border-radius: 10px;
          margin: 0 auto 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #6366f1, #60a5fa);
          color: #fff;
          font-weight: 700;
          font-size: 18px;
        }
        .card-header h2 { margin: 6px 0 0; font-size: 20px; color: #0f172a; }
        .subtitle { margin: 6px 0 0; font-size: 13px; color: #475569; }
        .form { padding: 18px; display:flex; flex-direction:column; gap:12px; }
        .field { display:flex; flex-direction:column; gap:6px; }
        .label-text { font-size:13px; color:#475569; }
        .input { padding:10px 12px; border-radius:8px; border:1px solid #e6eef8; outline:none; font-size:14px; background:#fff; }
        .input:focus { box-shadow:0 6px 18px rgba(59,130,246,0.08); border-color:#60a5fa; }
        .strength { display:flex; flex-direction:column; gap:6px; }
        .strength-bar { height:8px; background:#eef2ff; border-radius:6px; overflow:hidden; }
        .strength-fill { height:8px; transition:width 160ms ease; background:#fca5a5; }
        .strength-fill.s0 { background:#fca5a5; }
        .strength-fill.s1 { background:#fca5a5; }
        .strength-fill.s2 { background:#facc15; }
        .strength-fill.s3 { background:#60a5fa; }
        .strength-fill.s4 { background:#34d399; }
        .strength-text { color:#64748b; font-size:13px; }
        .terms { display:flex; align-items:center; gap:8px; font-size:13px; color:#475569; }
        .terms input { width:16px; height:16px; }
        .submit { margin-top:4px; padding:10px 12px; border-radius:10px; background:linear-gradient(90deg,#111827,#0f172a); color:white; font-weight:600; border:none; cursor:pointer; }
        .submit:active { transform: translateY(1px); }
        .alert { padding:8px 10px; border-radius:8px; font-size:13px; }
        .alert.error { background:#fff1f2; color:#b91c1c; }
        .alert.success { background:#ecfdf5; color:#065f46; }
        .footer-note { text-align:center; padding-top:6px; }
        .link-btn { background:none; border:none; color:#2563eb; text-decoration:underline; cursor:pointer; padding:0; }
        @media (max-width: 520px) {
          .card { padding:0; border-radius:10px; }
          .card-header { padding:16px; }
        }
      `}</style>
    </main>
  );
}
