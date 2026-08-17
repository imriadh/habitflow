import { useState } from "react";
import LoginForm from "../features/auth/LoginForm";
import SignupForm from "../features/auth/SignupForm";

export default function AuthPage() {
  const [mode, setMode] = useState("login");

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h1 className="auth-brand">HabitFlow</h1>
        <p className="auth-tagline">Small steps, every day.</p>

        {mode === "login" ? (
          <LoginForm onSwitchToSignup={() => setMode("signup")} />
        ) : (
          <SignupForm onSwitchToLogin={() => setMode("login")} />
        )}
      </div>
    </main>
  );
}