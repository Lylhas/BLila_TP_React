import { useState } from "react";
import type { Kabbale } from "../types/kabbale";

type Props = {
    initialValues: Kabbale;
    onSubmit: (kabbale: Kabbale) => void;
    onCancel?: () => void;
    submitLabel?: string;
};

const inputClass =
    "bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400";
const labelClass = "text-sm font-medium text-slate-300";

const KabbaleForm = ({ initialValues, onSubmit, onCancel, submitLabel = "Valider" }: Props) => {
    const [form, setForm] = useState<Kabbale>(initialValues);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit({ ...form, nom: form.nom.trim(), type: form.type.trim() });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 w-full max-w-md m-auto p-6 bg-slate-800 text-white rounded-xl border border-slate-700 shadow-lg"
        >
            {form.image && (
                <img
                    src={form.image}
                    alt={form.nom}
                    className="w-32 h-32 object-cover rounded-xl border-4 border-blue-800 self-center"
                />
            )}

            <div className="flex flex-col gap-1">
                <label htmlFor="nom" className={labelClass}>Nom</label>
                <input id="nom" name="nom" value={form.nom} onChange={handleChange} required className={inputClass} />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="type" className={labelClass}>Type</label>
                <input id="type" name="type" value={form.type} onChange={handleChange} required className={inputClass} />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="image" className={labelClass}>Image (chemin)</label>
                <input
                    id="image"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="/images/saga.png"
                    list="images-suggerees"
                    className={inputClass}
                />
                <datalist id="images-suggerees">
                    <option value="/images/saga.png" />
                    <option value="/images/rhune.png" />
                    <option value="/images/melo.png" />
                    <option value="/images/president.png" />
                </datalist>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input
                    type="checkbox"
                    name="estInitie"
                    checked={form.estInitie}
                    onChange={handleChange}
                    className="w-4 h-4 accent-yellow-400"
                />
                Initié
            </label>

            <div className="flex gap-3 mt-2">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 py-2 rounded-lg font-medium border border-slate-600 text-slate-300 hover:bg-slate-700 transition-colors"
                    >
                        Annuler
                    </button>
                )}
                <button
                    type="submit"
                    className="flex-1 py-2 rounded-lg font-semibold text-slate-900 bg-yellow-400 hover:bg-yellow-300 transition-colors"
                >
                    {submitLabel}
                </button>
            </div>
        </form>
    );
};

export default KabbaleForm;
