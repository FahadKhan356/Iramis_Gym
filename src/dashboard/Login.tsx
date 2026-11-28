import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const Login: React.FC = () => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError(t.dashboard.login.error);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
      <div className="w-full max-w-sm relative z-10">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg width="36" height="36" viewBox="0 0 22 22" fill="none">
              <rect x="1" y="8.5" width="3" height="5" rx="1" fill="white"/>
              <rect x="18" y="8.5" width="3" height="5" rx="1" fill="white"/>
              <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
              <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
              <rect x="6.5" y="10" width="9" height="2" rx="1" fill="white"/>
            </svg>
          </div>
          <h1 className="font-barlow font-bold uppercase text-headline-lg text-text-primary">{t.dashboard.login.title}</h1>
          <p className="text-text-muted text-body-sm font-inter mt-1">{t.dashboard.login.subtitle}</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest mb-2 text-xs">
                {t.dashboard.login.email}
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="admin@iramisgym.com"
                className="input-base"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest mb-2 text-xs">
                {t.dashboard.login.password}
              </label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="input-base"
                autoComplete="current-password"
              />
            </div>
            {error && (
              <div className="bg-error/10 border border-error/30 rounded-lg px-4 py-3">
                <p className="text-error text-body-sm font-inter">{error}</p>
              </div>
            )}
            <Button type="submit" variant="pill" size="lg" className="w-full" disabled={loading}>
              {loading ? 'Signing In...' : t.dashboard.login.submit}
            </Button>
          </form>
          <p className="text-center text-text-muted text-body-sm font-inter mt-6">
            Enter any email + password to demo
          </p>
        </Card>
      </div>
    </div>
  );
};
