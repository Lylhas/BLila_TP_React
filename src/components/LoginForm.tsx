import { useState } from "react";
import UserService from "../services/userService";
import type { SessionUser } from "../types/user";

type Props = {
  initialEmail?: string;
  notice?: string; // ex : "Inscription réussie !"
  onSuccess: (user: SessionUser) => void;
  onSwitchToSignup: () => void;
};

function LoginForm({ initialEmail = "", notice, onSuccess, onSwitchToSignup }: Props) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.includes("@") || password.length === 0) {
      setError("Renseigne un email valide et ton mot de passe");
      return;
    }

    setLoading(true);
    try {
      const user = await UserService.login(email, password);
      if (user) {
        onSuccess(user);
      } else {
        setError("Email ou mot de passe incorrect");
      }
    } catch {
      setError("Impossible de joindre l'API : lance json-server (port 3001)");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400";

  return (
    <div className="w-full max-w-md m-auto p-6 bg-slate-800 text-white rounded-xl border border-slate-700 shadow-lg">
      <h2 className="text-2xl font-bold text-yellow-400 text-center mb-4">Connexion</h2>

      {notice && <p className="mb-4 text-center text-green-400">{notice}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-1">
          <label htmlFor="login-email" className="text-sm font-medium text-slate-300">Email :</label>
          <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="login-password" className="text-sm font-medium text-slate-300">Mot de passe :</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus={Boolean(initialEmail)}
            className={inputClass}
          />
        </div>

        {error && <p className="text-sm text-red-400 text-center">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 py-2 rounded-lg font-semibold text-slate-900 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-60 transition-colors"
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-400">
        Pas encore de compte ?{" "}
        <button type="button" onClick={onSwitchToSignup} className="text-yellow-400 hover:underline">
          S'inscrire
        </button>
      </p>
    </div>
  );
}

export default LoginForm;
