import type { Kabbale } from "../types/kabbale";

// API servie par Netlify (netlify/server) : même origine que le site.
// Pour utiliser json-server en local, définir VITE_API_URL=http://localhost:3001/kabbales
const API_URL = import.meta.env.VITE_API_URL ?? "/api/kabbales";

function toJson(response: Response) {
    if (!response.ok && response.status !== 404) {
        throw new Error(`Erreur API (${response.status})`);
    }
    return response.json();
}

export default class KabbaleService {
    // GET /kabbales : toute la liste
    static getKabbales(): Promise<Kabbale[]> {
        return fetch(API_URL)
            .then(toJson);
    }

    // GET /kabbales/:id : une seule Kabbale (null si elle n'existe pas)
    static getKabbale(id: number): Promise<Kabbale | null> {
        return fetch(`${API_URL}/${id}`)
            .then(toJson)
            .then(data => KabbaleService.isEmpty(data) ? null : data);
    }

    // L'API renvoie {} quand l'id n'existe pas
    static isEmpty(data: object): boolean {
        return Object.keys(data).length === 0;
    }

    // POST /kabbales : ajoute une Kabbale (json-server génère l'id)
    static createKabbale(kabbale: Kabbale): Promise<Kabbale> {
        const { id, ...data } = kabbale;
        void id; // l'id fourni par le formulaire est ignoré
        return fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' }
        })
            .then(response => response.json());
    }

    // PUT /kabbales/:id : modifie une Kabbale
    static updateKabbale(kabbale: Kabbale): Promise<Kabbale> {
        return fetch(`${API_URL}/${kabbale.id}`, {
            method: 'PUT',
            body: JSON.stringify(kabbale),
            headers: { 'Content-Type': 'application/json' }
        })
            .then(toJson);
    }

    // DELETE /kabbales/:id : supprime une Kabbale
    static deleteKabbale(kabbale: Kabbale): Promise<object> {
        return fetch(`${API_URL}/${kabbale.id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
            .then(toJson);
    }

    // Recherche par nom ou type.
    // Filtrage côté client : fonctionne quelle que soit la version de json-server
    // (le paramètre ?q= n'existe plus dans json-server v1).
    static searchKabbales(term: string): Promise<Kabbale[]> {
        const recherche = term.trim().toLowerCase();
        return KabbaleService.getKabbales()
            .then(kabbales => kabbales.filter(k =>
                k.nom.toLowerCase().includes(recherche) ||
                k.type.toLowerCase().includes(recherche)
            ));
    }
}
