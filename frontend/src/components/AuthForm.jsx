import React, { useState } from 'react';

function AuthForm({ type, onSubmit, onSwitch }) {
  const isRegister = type === 'register';
  const [formData, setFormData] = useState({ username: '', fullname: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      setIsSubmitting(true);
      await onSubmit(formData);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to complete this request.');
    } finally { setIsSubmitting(false); }
  };

  return (
    <section className="auth-page">
      <h1>{isRegister ? 'Create Account' : 'Login'}</h1>
      <form className="expense-form auth-form" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}
        {isRegister && <><label>Username:<input required name="username" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} /></label><label>Full Name:<input required name="fullname" value={formData.fullname} onChange={(e) => setFormData({ ...formData, fullname: e.target.value })} /></label></>}
        <label>Email:<input required type="email" name="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></label>
        <label>Password:<input required type="password" minLength="6" name="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} /></label>
        <div className="form-actions"><button className="button primary" disabled={isSubmitting}>{isSubmitting ? 'Please wait...' : isRegister ? 'Register' : 'Login'}</button></div>
      </form>
      <p className="auth-switch">{isRegister ? 'Already registered?' : 'New user?'} <button className="nav-link" onClick={onSwitch}>{isRegister ? 'Login' : 'Create an account'}</button></p>
    </section>
  );
}

export default AuthForm;
