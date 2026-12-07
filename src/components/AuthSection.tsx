import { useState } from "react";
import SignupForm from "./SignupForm";
import LoginForm from "./LoginForm";
import type { SessionUser } from "../types/user";

type Props = {
  user: SessionUser | null;
  onLogin: (user: SessionUser) => void;
  onLogout: () => void;
};

// Inscription -> (compte créé) -> Connexion -> (connecté) -> message de bienvenue
function AuthSection({ user, onLogin, onLogout }: Props) {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [emailInscrit, setEmailInscrit] = useState("");
  const [notice, setNotice] = useState("");

  if (user) {
    return (
      <div className="w-full max-w-md m-auto p-6 bg-slate-800 text-white rounded-xl border border-slate-700 shadow-lg text-center">
        <p className="text-lg">
          Connecté en tant que <span className="font-bold text-yellow-400">{user.username}</span>
        </p>
        <button
          type="button"
          onClick={onLogout}
          className="mt-4 px-4 py-2 rounded-lg font-medium border border-slate-600 text-slate-300 hover:bg-slate-700 transition-colors"
        >
          Se déconnecter
        </button>
      </div>
    );
  }

  if (mode === "login") {
    return (
      <LoginForm
        initialEmail={emailInscrit}
        notice={notice}
        onSuccess={onLogin}
        onSwitchToSignup={() => { setNotice(""); setMode("signup"); }}
      />
    );
  }

  return (
    <SignupForm
      onSuccess={(email) => {
        setEmailInscrit(email);
        setNotice("Inscription réussie ! Connecte-toi pour continuer.");
        setMode("login");
      }}
      onSwitchToLogin={() => { setEmailInscrit(""); setNotice(""); setMode("login"); }}
    />
  );
}

export default AuthSection;
