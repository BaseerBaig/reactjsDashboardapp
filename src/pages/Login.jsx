import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldCheck } from 'lucide-react';
import { AuthContext } from '../context/AuthContext.jsx';

const demoUser = {
  email: 'admin@example.com',
  password: 'admin123',
  name: 'Admin User',
};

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

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.email === demoUser.email && formData.password === demoUser.password) {
      login({ name: demoUser.name, email: demoUser.email });
      navigate('/app/dashboard');
      return;
    }

    setError('Invalid email or password');
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-icon">
          <ShieldCheck size={34} />
        </div>
        <h1>Login</h1>
        <p>Enter your details to open the dashboard.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Email</label>
          <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <label>Password</label>
          <div className="input-group">
            <Lock size={18} />
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="primary-btn">Login</button>
        </form>

      </section>
    </main>
  );
}

export default Login;
