import { type Kabbale } from "../types/kabbale";
import { useEffect, useState } from "react";
import KabbaleCard from "./KabbaleCard";
import KabbaleForm from "./KabbaleForm";
import KabbaleService from "../services/kabbaleService";

type Props = {
  peutAjouter?: boolean; // le bouton d'ajout n'apparaît que si l'utilisateur est connecté
};

// Valeurs de départ du formulaire d'ajout (l'id est généré par json-server)
const nouvelleKabbale: Kabbale = { id: 0, nom: "", type: "", image: "/images/saga.png", estInitie: false };

export default function Kabbaldex({ peutAjouter = false }: Props) {
  const [kabbales, setKabbales] = useState<Kabbale[]>([]);
  const [erreur, setErreur] = useState(false);
  const [ajoutOuvert, setAjoutOuvert] = useState(false);

  // Charge la liste via l'API
  useEffect(() => {
    KabbaleService.getKabbales()
      .then((kabbales) => setKabbales(kabbales))
      .catch(() => setErreur(true));
  }, []);

  // PUT : on enregistre le changement dans db.json, puis on met à jour le state
  const basculerInitie = (id: number) => {
    const kabbale = kabbales.find((k) => k.id === id);
    if (!kabbale) return;

    const modifiee = { ...kabbale, estInitie: !kabbale.estInitie };
    KabbaleService.updateKabbale(modifiee).then(() => {
      setKabbales((kabbalesActuelles) =>
        kabbalesActuelles.map((k) => (k.id === id ? modifiee : k))
      );
    });
  };

  // DELETE : on supprime dans db.json, puis on met à jour le state
  const removeKabbale = (id: number) => {
    const kabbale = kabbales.find((k) => k.id === id);
    if (!kabbale) return;

    KabbaleService.deleteKabbale(kabbale).then(() => {
      setKabbales((kabbalesActuelles) =>
        kabbalesActuelles.filter((k) => k.id !== id)
      );
    });
  };

  // POST : on ajoute dans db.json, puis on ajoute la carte créée au state
  const ajouterKabbale = (kabbale: Kabbale) => {
    KabbaleService.createKabbale(kabbale)
      .then((creee) => {
        setKabbales((kabbalesActuelles) => [...kabbalesActuelles, creee]);
        setAjoutOuvert(false);
      })
      .catch(() => setErreur(true));
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      {peutAjouter && !ajoutOuvert && (
        <button
          type="button"
          onClick={() => setAjoutOuvert(true)}
          className="px-5 py-2 rounded-lg font-semibold text-slate-900 bg-yellow-400 hover:bg-yellow-300 transition-colors"
        >
          + Ajouter une card
        </button>
      )}

      {peutAjouter && ajoutOuvert && (
        <KabbaleForm
          initialValues={nouvelleKabbale}
          onSubmit={ajouterKabbale}
          onCancel={() => setAjoutOuvert(false)}
          submitLabel="Ajouter"
        />
      )}

      <div className="flex flex-row items-center justify-center flex-wrap gap-4">
        {kabbales.map((kabbale) => (
          <KabbaleCard key={kabbale.id} kabbale={kabbale} basculerInitie={basculerInitie} removeKabbale={removeKabbale} />
        ))}
        {erreur && (
          <p>Impossible de joindre l'API. Réessaie dans quelques instants.</p>
        )}
        {!erreur && kabbales.length === 0 && (
          <p>Aucune carte dans la collection</p>
        )}
      </div>
    </div>
  );
}
