import type { Kabbale } from "../types/kabbale";
import BadgeKabbale from "./BadgeKabbale";
import ActionButton from "./ActionButton";
import { useState } from "react";
import { Link } from "react-router-dom";

const KabbaleCard = ({ kabbale, basculerInitie, removeKabbale }: { kabbale: Kabbale; basculerInitie: (id: number) => void; removeKabbale: (id: number) => void }) => { //recupérer les props de KabbaleIndex et ensuite les typé via typescript
    const [isHovered, setIsHovered] = useState(false);
    const handleMouseEnter = () => {
        setIsHovered(true);
    };
    const handleMouseLeave = () => {
        setIsHovered(false);
    };
    const borderColor = isHovered ? 'border-red-900' : 'border-blue-800';

    return (
        <div key={kabbale.id} className="bg-neutral-primary-soft block max-w-sm border border-default rounded-base shadow-xs border-4 rounded-xl " style={{ borderColor }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            {/* Cliquer sur la carte ouvre sa page, où on peut la modifier ou la supprimer */}
            <Link to={`/kabbale/${kabbale.id}`} className="block cursor-pointer">
                <img className="rounded-t-base w-100" src={kabbale.image} alt={kabbale.nom} />
                <div className="p-6 text-center">
                    <span className="inline-flex items-center bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm">
                        Type : {kabbale.type}
                    </span>
                    <h5 className="mt-3 mb-6 text-2xl font-semibold tracking-tight text-heading">{kabbale.nom}</h5>
                    <BadgeKabbale nom={kabbale.nom} initie={kabbale.estInitie} />
                </div>
            </Link>
            <button onClick={() => basculerInitie(kabbale.id)} className={`w-full py-2 rounded-lg font-medium text-sm text-white bg-brand-default hover:bg-brand-hover ${kabbale.estInitie ? 'bg-red-900' : 'bg-indigo-900'}`} >
                {kabbale.estInitie ? "Désinitier" : "Initier"}
            </button>
            <ActionButton
                label="Supprimer de la collection"
                onClick={() => removeKabbale(kabbale.id)}
            />
        </div>
    );
};

export default KabbaleCard;
