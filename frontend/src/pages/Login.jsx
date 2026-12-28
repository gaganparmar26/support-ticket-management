import { useState } from "react";
import { useAuth } from "../context/auth";
import Icon from "../components/Icon";

const Login = () => {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      await login({ email: email.trim(), password });
    } catch (err) {
      setError(err.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-topbar">
        <a className="brand" href="/login">
          <span className="brand-icon">S</span>
          <span>SupportDesk</span>
        </a>
        <span className="login-secure">Secure workspace access</span>
      </div>

      <section className="login-layout">
        <div className="login-intro">
          <div className="login-intro-content">
            <span className="intro-tag">
              <span className="status-dot"></span>
              CUSTOMER SUPPORT WORKSPACE
            </span>
            <h1>Great support starts with a clear view.</h1>
            <p>
              Keep every customer request organized, track progress and
              deliver better support from one simple workspace.
            </p>

            <div className="login-feature-list">
              <div>
                <span className="feature-check">✓</span>
                <span>One place for every support ticket</span>
              </div>
              <div>
                <span className="feature-check">✓</span>
                <span>Clear status and priority tracking</span>
              </div>
              <div>
                <span className="feature-check">✓</span>
                <span>A simpler way to manage customer requests</span>
              </div>
            </div>
          </div>

          <div className="intro-decoration decoration-one"></div>
          <div className="intro-decoration decoration-two"></div>
        </div>

        <div className="login-form-area">
          <div className="login-card">
            <div className="login-heading">
              <div className="login-icon"><Icon name="shield" size={20} /></div>
              <p className="eyebrow">WELCOME BACK</p>
              <h2>Sign in</h2>
              <p>Enter your credentials to access your workspace.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="primary-button login-submit"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in to workspace"}
                {!loading && <span>→</span>}
              </button>
            </form>

            <div className="login-security">
              <span><Icon name="shield" size={16} /></span>
              Your workspace is protected with secure authentication.
            </div>
          </div>
        </div>
      </section>

      <footer className="login-bottom">
        <span>© {new Date().getFullYear()} SupportDesk</span>
        <span>Simple tools. Better support.</span>
      </footer>
    </main>
  );
};

export default Login;
