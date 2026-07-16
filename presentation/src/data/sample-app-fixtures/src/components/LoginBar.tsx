import { useState, type FormEvent } from "react";
import { useAuth } from "../hooks/useAuth";

export function LoginBar() {
  const { user, loading, error, login, logout } = useAuth();
  const [email, setEmail] = useState("ada@graphify.dev");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await login(email);
    } catch {
      // error is surfaced via the AuthContext
    }
  }

  if (user) {
    return (
      <div className="login-bar login-bar--in">
        <span>
          Signed in as <strong>{user.name}</strong>
        </span>
        <button type="button" onClick={logout}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <form className="login-bar" onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@graphify.dev"
      />
      <button type="submit" disabled={loading}>
        {loading ? "Signing in…" : "Sign in"}
      </button>
      {error && <span className="login-bar__error">{error}</span>}
    </form>
  );
}
