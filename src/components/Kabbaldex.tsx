import { type Kabbale } from "../types/kabbale";
import { useEffect, useState } from "react";
import KabbaleCard from "./KabbaleCard";
import KabbaleService from "../services/kabbaleService";

export default function Kabbaldex() {
  const [kabbales, setKabbales] = useState<Kabbale[]>([]);
  const [erreur, setErreur] = useState(false);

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

  return (
      <div className="flex flex-row items-center justify-center p-4 flex-wrap gap-4">
        {kabbales.map((kabbale) => (
          <KabbaleCard key={kabbale.id} kabbale={kabbale} basculerInitie={basculerInitie} removeKabbale={removeKabbale} />
        ))}
        {erreur && (
          <p>Impossible de joindre l'API : lance json-server (npx json-server@0.17.4 --watch db.json --port 3001)</p>
        )}
        {!erreur && kabbales.length === 0 && (
          <p>Aucune carte dans la collection</p>
        )}
      </div>
  );
}
