import type { Kabbale } from "../types/kabbale";

const API_URL = "http://localhost:3001/kabbales";

export default class KabbaleService {
    // GET /kabbales : toute la liste
    static getKabbales(): Promise<Kabbale[]> {
        return fetch(API_URL)
            .then(response => response.json());
    }

    // GET /kabbales/:id : une seule Kabbale (null si elle n'existe pas)
    static getKabbale(id: number): Promise<Kabbale | null> {
        return fetch(`${API_URL}/${id}`)
            .then(response => response.json())
            .then(data => KabbaleService.isEmpty(data) ? null : data);
    }

    // json-server renvoie {} quand l'id n'existe pas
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
            .then(response => response.json());
    }

    // DELETE /kabbales/:id : supprime une Kabbale
    static deleteKabbale(kabbale: Kabbale): Promise<object> {
        return fetch(`${API_URL}/${kabbale.id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
            .then(response => response.json());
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
