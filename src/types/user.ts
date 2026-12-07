export interface User {
    id: number;
    username: string;
    email: string;
    password: string; // ⚠️ en clair : acceptable pour un exercice avec json-server, jamais en production
}

// Ce qu'on garde en session : jamais le mot de passe
export type SessionUser = Pick<User, "id" | "username" | "email">;
