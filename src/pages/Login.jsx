import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { AuthContext } from '../context/AuthContext.jsx';

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleLoginButtonClick = () => {
    console.log('Login button clicked:', formData.email, formData.password);
  };

  const handleSubmit = (event) => {
          console.log('Error: Please enter email and password',formData.email, formData.password);

    event.preventDefault();
  
    if (!formData.email || !formData.password) {
      setError('Please enter email and password');
      return;
    }

    const displayName = formData.email.split('@')[0] || 'User';
    login({ name: displayName, email: formData.email });
    navigate('/app/dashboard');
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-icon">
          <ShieldCheck size={34} />
        </div>
        <h1>Login Portal</h1>
        <p>Enter your details to open the dashboard.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">Email</label>
          <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              id="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <label htmlFor="password">Password</label>
          <div className="input-group">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="primary-btn" onClick={handleLoginButtonClick}>
            Login
          </button>
        </form>

      </section>
    </main>
  );
}

export default Login;
