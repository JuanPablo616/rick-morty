'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const getUsers = (): { email: string; password: string }[] => {
    try {
      const raw = localStorage.getItem('users');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveUsers = (users: { email: string; password: string }[]) => {
    localStorage.setItem('users', JSON.stringify(users));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.email || !form.password || !confirmPassword) {
      setError('Todos los campos son obligatorios');
      return;
    }

    if (form.password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    const users = getUsers();
    const exists = users.some(u => u.email.toLowerCase() === form.email.toLowerCase());
    if (exists) {
      setError('Ya existe una cuenta con ese correo');
      return;
    }

    users.push({ email: form.email, password: form.password });
    saveUsers(users);
    setSuccess('Registro exitoso. Ahora puedes iniciar sesión.');
    setForm({ email: '', password: '' });
    setConfirmPassword('');
    setMode('login');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.email || !form.password) {
      setError('Todos los campos son obligatorios');
      return;
    }

    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === form.email.toLowerCase());
    if (!user) {
      setError('Usuario no encontrado. Puedes registrarte primero.');
      return;
    }

    if (user.password !== form.password) {
      setError('Contraseña incorrecta');
      return;
    }

    // Simulate token and set current user
    const token = Math.random().toString(36).substr(2);
    localStorage.setItem('token', token);
    localStorage.setItem('currentUser', user.email);
    setSuccess('Inicio de sesión exitoso. Redirigiendo...');
    // Redirect to home (or dashboard)
    router.replace('/home');
  };

  return (
    <main className="login-root">
      <div className="card">
        <div className="card-header">
          <div className="logo">RM</div>
          <h2>{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</h2>
          <p className="subtitle">Accede a tu panel de personajes</p>
        </div>

        <div className="tabs" role="tablist" aria-label="Auth tabs">
          <button
            type="button"
            aria-selected={mode === 'login'}
            className={`tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => { setError(null); setSuccess(null); setMode('login'); }}
          >
            Login
          </button>
        
        </div>

        <form
          onSubmit={mode === 'login' ? handleSubmit : handleRegister}
          className="form"
          noValidate
        >
          {error && <div className="alert error">{error}</div>}
          {success && <div className="alert success">{success}</div>}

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

          {mode === 'register' && (
            <label className="field">
              <span className="label-text">Confirmar contraseña</span>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Repite la contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input"
                aria-required
              />
            </label>
          )}

          <button type="submit" className="submit">
            {mode === 'login' ? 'Ingresar' : 'Crear cuenta'}
          </button>

          <div className="footer-note">
            {mode === 'login' ? (
              <small>
                ¿No tienes cuenta?{' '}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setError(null);
                    setSuccess(null);
                    router.replace('/register');
                  }}
                >
                  Regístrate
                </button>
              </small>
            ) : (
              <small>
                ¿Ya tienes cuenta?{' '}
                <button type="button" className="link-btn" onClick={() => { setMode('login'); setError(null); setSuccess(null); }}>
                  Iniciar sesión
                </button>
              </small>
            )}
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
          max-width: 420px;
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

        .card-header h2 {
          margin: 6px 0 0;
          font-size: 20px;
          color: #0f172a;
        }

        .subtitle {
          margin: 6px 0 0;
          font-size: 13px;
          color: #475569;
        }

        .tabs {
          display: flex;
          gap: 6px;
          padding: 12px;
          justify-content: center;
          background: #fbfbff;
        }

        .tab {
          padding: 8px 14px;
          border-radius: 8px;
          background: transparent;
          border: none;
          cursor: pointer;
          color: #475569;
          font-weight: 600;
        }

        .tab.active {
          background: linear-gradient(90deg,#eef2ff,#eef6ff);
          box-shadow: 0 4px 10px rgba(2,6,23,0.04);
          color: #0f172a;
        }

        .form {
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .label-text {
          font-size: 13px;
          color: #475569;
        }

        .input {
          padding: 10px 12px;
          border-radius: 8px;
          border: 1px solid #e6eef8;
          outline: none;
          font-size: 14px;
          background: #fff;
        }

        .input:focus {
          box-shadow: 0 6px 18px rgba(59,130,246,0.08);
          border-color: #60a5fa;
        }

        .submit {
          margin-top: 4px;
          padding: 10px 12px;
          border-radius: 10px;
          background: linear-gradient(90deg,#111827,#0f172a);
          color: white;
          font-weight: 600;
          border: none;
          cursor: pointer;
        }

        .submit:active { transform: translateY(1px); }

        .alert {
          padding: 8px 10px;
          border-radius: 8px;
          font-size: 13px;
        }

        .alert.error {
          background: #fff1f2;
          color: #b91c1c;
        }

        .alert.success {
          background: #ecfdf5;
          color: #065f46;
        }

        .footer-note {
          text-align: center;
          padding-top: 6px;
        }

        .link-btn {
          background: none;
          border: none;
          color: #2563eb;
          text-decoration: underline;
          cursor: pointer;
          padding: 0;
        }

        @media (max-width: 520px) {
          .card { padding: 0; border-radius: 10px; }
          .card-header { padding: 16px; }
        }
      `}</style>
    </main>
  );
}
