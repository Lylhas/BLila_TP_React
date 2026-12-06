import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Kabbale } from "../types/kabbale";
import BadgeKabbale from "../components/BadgeKabbale";
import KabbaleService from "../services/kabbaleService";

const KabbaleDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [kabbale, setKabbale] = useState<Kabbale | null>(null);
    const [introuvable, setIntrouvable] = useState(false);

    useEffect(() => {
        if (id) {
            KabbaleService.getKabbale(Number(id))
                .then(kabbale => {
                    if (kabbale) {
                        setKabbale(kabbale);
                    } else {
                        setIntrouvable(true);
                    }
                })
                .catch(() => setIntrouvable(true));
        }
    }, [id]);

    // DELETE via le service, puis retour à l'accueil
    const handleDelete = () => {
        if (kabbale && window.confirm(`Supprimer ${kabbale.nom} ?`)) {
            KabbaleService.deleteKabbale(kabbale)
                .then(() => navigate("/"));
        }
    };

    if (introuvable) return <p className="p-4 text-center">Kabbale introuvable (l'API est-elle lancée ?).</p>;
    if (!kabbale) return <p className="p-4 text-center">Chargement...</p>;

    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <div className="max-w-sm w-full border-4 border-blue-800 rounded-xl overflow-hidden">
                <img className="w-full" src={kabbale.image} alt={kabbale.nom} />
                <div className="p-6 text-center">
                    <span className="inline-flex items-center border text-xs font-medium px-1.5 py-0.5 rounded-sm">
                        Type : {kabbale.type}
                    </span>
                    <h1 className="mt-3 mb-6 text-2xl font-semibold tracking-tight">{kabbale.nom}</h1>
                    <BadgeKabbale nom={kabbale.nom} initie={kabbale.estInitie} />
                </div>
                <div className="flex">
                    <Link
                        to={`/kabbale/${kabbale.id}/edit`}
                        className="flex-1 py-2 text-center font-medium text-sm text-white bg-indigo-900 hover:bg-indigo-800"
                    >
                        Modifier
                    </Link>
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="flex-1 py-2 font-medium text-sm text-white bg-red-900 hover:bg-red-800"
                    >
                        Supprimer
                    </button>
                </div>
            </div>
            <Link to="/" className="underline">Retour à l'accueil</Link>
        </div>
    );
};

export default KabbaleDetail;
