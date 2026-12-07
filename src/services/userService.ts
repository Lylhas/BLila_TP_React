import type { SessionUser, User } from "../types/user";

const API_URL = "http://localhost:3001/users";

export default class UserService {
    // GET /users?email=... : les comptes ayant cet email (0 ou 1)
    static findByEmail(email: string): Promise<User[]> {
        return fetch(`${API_URL}?email=${encodeURIComponent(email.trim().toLowerCase())}`)
            .then(response => response.json());
    }

    // POST /users : crée un compte (json-server génère l'id)
    static createUser(user: Omit<User, "id">): Promise<User> {
        return fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({ ...user, email: user.email.trim().toLowerCase() }),
            headers: { 'Content-Type': 'application/json' }
        })
            .then(response => response.json());
    }

    // Vérifie email + mot de passe. Renvoie l'utilisateur (sans mot de passe) ou null.
    static login(email: string, password: string): Promise<SessionUser | null> {
        return UserService.findByEmail(email).then(users => {
            const user = users.find(u => u.password === password);
            return user ? { id: user.id, username: user.username, email: user.email } : null;
        });
    }
}
