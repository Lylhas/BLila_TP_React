
import { useState } from "react";

interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface Errors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function SignupForm() {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState("");

  // Gestion des changements dans les champs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Vérification des champs
  const validate = () => {
    const newErrors: Errors = {};

    if (formData.username.trim().length < 3) {
      newErrors.username =
        "Le nom doit contenir au moins 3 caractères";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Email invalide";
    }

    if (formData.password.length < 6) {
      newErrors.password =
        "Le mot de passe doit contenir au moins 6 caractères";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword =
        "Les mots de passe ne correspondent pas";
    }

    return newErrors;
  };

  // Soumission du formulaire
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);
    setSuccess("");

    if (Object.keys(validationErrors).length === 0) {
      console.log("Inscription :", formData);
      setSuccess("Inscription réussie !");
    }
  };

  const inputClass =
    "bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400";

  return (
    <div className="w-full max-w-md m-auto p-6 bg-slate-800 text-white rounded-xl border border-slate-700 shadow-lg">
      <h2 className="text-2xl font-bold text-yellow-400 text-center mb-4">Formulaire d'inscription</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-sm font-medium text-slate-300">Nom d'utilisateur :</label>
          <input
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.username && <p className="text-sm text-red-400">{errors.username}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-slate-300">Email :</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.email && <p className="text-sm text-red-400">{errors.email}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm font-medium text-slate-300">Mot de passe :</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.password && <p className="text-sm text-red-400">{errors.password}</p>}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-300">Confirmer le mot de passe :</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.confirmPassword && <p className="text-sm text-red-400">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit"
          className="mt-2 py-2 rounded-lg font-semibold text-slate-900 bg-yellow-400 hover:bg-yellow-300 transition-colors"
        >
          S'inscrire
        </button>
      </form>

      {success && <p className="mt-4 text-center text-green-400">{success}</p>}
    </div>
  );
}

export default SignupForm;
