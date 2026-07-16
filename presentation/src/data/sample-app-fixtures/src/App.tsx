import { AuthProvider } from "./context/AuthContext";
import { Board } from "./components/Board";
import { LoginBar } from "./components/LoginBar";
import "./App.css";

export default function App() {
  return (
    <AuthProvider>
      <div className="app-shell">
        <header className="app-header">
          <h1>Task Board</h1>
          <LoginBar />
        </header>
        <main className="app-main">
          <Board />
        </main>
      </div>
    </AuthProvider>
  );
}
