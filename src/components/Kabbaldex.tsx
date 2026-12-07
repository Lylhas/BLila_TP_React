import { type Kabbale, TYPES_KABBALE } from "../types/kabbale";
import { useEffect, useState } from "react";
import KabbaleCard from "./KabbaleCard";
import KabbaleForm from "./KabbaleForm";
import KabbaleService from "../services/kabbaleService";

// Compare sans tenir compte des majuscules ni des accents ("prophete" trouve "Prophète")
const normaliser = (texte: string) =>
  texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// Valeurs de départ du formulaire d'ajout (l'id est généré par json-server)
const nouvelleKabbale: Kabbale = { id: 0, nom: "", type: "", image: "/images/saga.png", estInitie: false };

export default function Kabbaldex() {
  const [kabbales, setKabbales] = useState<Kabbale[]>([]);
  const [erreur, setErreur] = useState(false);
  const [ajoutOuvert, setAjoutOuvert] = useState(false);
  const [erreurAjout, setErreurAjout] = useState("");
  const [recherche, setRecherche] = useState("");
  const [typeFiltre, setTypeFiltre] = useState(""); // "" = tous les types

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
    setErreurAjout("");
    KabbaleService.createKabbale(kabbale)
      .then((creee) => {
        setKabbales((kabbalesActuelles) => [...kabbalesActuelles, creee]);
        setAjoutOuvert(false);
      })
      .catch(() => setErreurAjout("Impossible d'ajouter la carte. Vérifie que json-server est lancé."));
  };

  // Liste affichée : recherche (nom ou type) + filtre par type
  const termeRecherche = normaliser(recherche);
  const kabbalesVisibles = kabbales.filter(
    (k) =>
      (typeFiltre === "" || normaliser(k.type) === normaliser(typeFiltre)) &&
      (normaliser(k.nom).includes(termeRecherche) || normaliser(k.type).includes(termeRecherche))
  );

  const chipClass = (actif: boolean) =>
    `px-3 py-1 rounded-full text-sm font-medium border transition-colors ${
      actif
        ? "bg-yellow-400 text-slate-900 border-yellow-400"
        : "border-slate-600 text-slate-300 hover:bg-slate-700"
    }`;

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      {!ajoutOuvert && (
        <button
          type="button"
          onClick={() => setAjoutOuvert(true)}
          className="px-5 py-2 rounded-lg font-semibold text-slate-900 bg-yellow-400 hover:bg-yellow-300 transition-colors"
        >
          + Ajouter une card
        </button>
      )}

      {ajoutOuvert && (
        <KabbaleForm
          initialValues={nouvelleKabbale}
          onSubmit={ajouterKabbale}
          onCancel={() => setAjoutOuvert(false)}
          submitLabel="Ajouter"
        />
      )}

      {erreurAjout && <p className="text-red-400">{erreurAjout}</p>}

      <div className="flex flex-col items-center gap-3 w-full max-w-xl">
        <input
          type="search"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher une carte (nom ou type)..."
          aria-label="Rechercher une carte"
          className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrer par type">
          <button type="button" onClick={() => setTypeFiltre("")} className={chipClass(typeFiltre === "")}>
            Tous
          </button>
          {TYPES_KABBALE.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFiltre(typeFiltre === type ? "" : type)}
              className={chipClass(typeFiltre === type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-row items-center justify-center flex-wrap gap-4">
        {kabbalesVisibles.map((kabbale) => (
          <KabbaleCard key={kabbale.id} kabbale={kabbale} basculerInitie={basculerInitie} removeKabbale={removeKabbale} />
        ))}
        {erreur && (
          <p>Impossible de joindre l'API. Réessaie dans quelques instants.</p>
        )}
        {!erreur && kabbales.length === 0 && (
          <p>Aucune carte dans la collection</p>
        )}
        {!erreur && kabbales.length > 0 && kabbalesVisibles.length === 0 && (
          <p>Aucune carte ne correspond à ta recherche</p>
        )}
      </div>
    </div>
  );
}
