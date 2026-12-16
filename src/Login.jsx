
import { useState } from "react";
import {
  BookOpen,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import "./Login.css";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (username === "admin" && password === "admin123") {
      onLogin({
        username: "admin",
        role: "admin"
      });
    } else if (
      username === "STU001" &&
      password === "student123"
    ) {
      onLogin({
        username: "STU001",
        role: "student"
      });
    } else {
      setError("Incorrect username or password. Please try again.");
    }
  }

  return (
    <div className="login-page">
      <div className="login-shell">

        {/* LEFT SIDE */}

        <section className="login-left">

          <div className="login-brand">
            <div className="brand-icon">
              <BookOpen size={27} />
            </div>
            <span>BookNest</span>
          </div>

          <div className="login-welcome">
            <span className="welcome-tag">
              YOUR DIGITAL LIBRARY
            </span>

            <h1>
              Every book
              <br />
              opens a new
              <br />
              <span>world.</span>
            </h1>

            <p>
              Discover stories, explore knowledge, and make
              every reading moment count.
            </p>

            <div className="book-illustration">

              <div className="book book-one">
                <span>KNOWLEDGE</span>
              </div>

              <div className="book book-two">
                <span>IMAGINATION</span>
              </div>

              <div className="book book-three">
                <span>DISCOVER</span>
              </div>

              <div className="plant">✦</div>

            </div>
          </div>

          <div className="login-footer">
            Read more. Learn more. Grow more.
          </div>

        </section>

        {/* RIGHT SIDE */}

        <section className="login-right">

          <div className="mobile-brand">
            <BookOpen size={25} />
            <span>BookNest</span>
          </div>

          <div className="login-card">

            <div className="login-card-icon">
              <BookOpen size={25} />
            </div>

            <span className="login-small-title">
              WELCOME BACK
            </span>

            <h2>Sign in to BookNest</h2>

            <p className="login-description">
              Enter your account details to continue.
            </p>

            <form onSubmit={handleLogin}>

              <label htmlFor="username">
                Username
              </label>

              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />

              <label htmlFor="password">
                Password
              </label>

              <div className="password-field">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>

              </div>

              {error && (
                <div className="login-error">
                  {error}
                </div>
              )}

              <button
                className="login-button"
                type="submit"
              >
                Sign In
                <ArrowRight size={19} />
              </button>

            </form>

            <div className="login-bottom">
              <span>BOOKNEST DIGITAL LIBRARY</span>
              <span>Read • Discover • Grow</span>
            </div>

          </div>

          <div className="login-copyright">
            © 2026 BookNest. Your reading journey starts here.
          </div>

        </section>

      </div>
    </div>
  );
}
