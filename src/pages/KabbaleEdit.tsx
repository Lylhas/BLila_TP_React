import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Kabbale } from "../types/kabbale";
import KabbaleForm from "../components/KabbaleForm";
import KabbaleService from "../services/kabbaleService";

const KabbaleEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [kabbale, setKabbale] = useState<Kabbale | null>(null);
    const [introuvable, setIntrouvable] = useState(false);

    // Récupère la Kabbale à modifier (GET via le service)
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

    // Met à jour la Kabbale (PUT via le service) puis retourne sur sa page
    const handleUpdate = (updatedKabbale: Kabbale) => {
        KabbaleService.updateKabbale(updatedKabbale)
            .then(() => navigate(`/kabbale/${id}`));
    };

    if (introuvable) return <p className="p-4 text-center">Kabbale introuvable (l'API est-elle lancée ?).</p>;
    if (!kabbale) return <p className="p-4 text-center">Chargement...</p>;

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-center mb-6">Modifier {kabbale.nom}</h1>
            <KabbaleForm
                initialValues={kabbale}
                onSubmit={handleUpdate}
                onCancel={() => navigate(`/kabbale/${id}`)}
                submitLabel="Enregistrer"
            />
        </div>
    );
};

export default KabbaleEdit;
