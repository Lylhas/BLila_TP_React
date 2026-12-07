export interface Kabbale {
    id: number;
    nom: string;
    type: string;
    image: string; // chemin public (ex: "/images/saga.png"), car une image importée ne peut pas être stockée dans db.json
    estInitie: boolean; //l'etat de l'initation est directement dans la donnée
}

// Types proposés dans le filtre
export const TYPES_KABBALE = ["Ange", "Gardien", "Aspirant", "Prophète"];
