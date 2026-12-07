import { useState } from "react";
import Footer from "../components/Footer";
import Kabbaldex from "../components/Kabbaldex";
import Compteur from "../components/Compteur";
import AuthSection from "../components/AuthSection";
import Header from "../components/Header";
import type { SessionUser } from "../types/user";

const SESSION_KEY = "kabbale_user";

// Relit l'utilisateur connecté (reste connecté après un rechargement de page)
const lireSession = (): SessionUser | null => {
    try {
        const brut = localStorage.getItem(SESSION_KEY);
        return brut ? JSON.parse(brut) : null;
    } catch {
        return null;
    }
};

const Accueil = () => {
    const [user, setUser] = useState<SessionUser | null>(lireSession);

    const handleLogin = (connecte: SessionUser) => {
        localStorage.setItem(SESSION_KEY, JSON.stringify(connecte));
        setUser(connecte);
    };

    const handleLogout = () => {
        localStorage.removeItem(SESSION_KEY);
        setUser(null);
    };

    return (
        <div className="flex flex-col h-screen">
            <Header />
            <section className="flex flex-row flex-wrap m-auto justify-center">
                <Kabbaldex peutAjouter={user !== null} />
            </section>
            <section>
                <AuthSection user={user} onLogin={handleLogin} onLogout={handleLogout} />
            </section>
            <section className="flex flex-row flex-wrap m-auto justify-center">
                <Compteur />
            </section>
            <Footer />
        </div>
    );
};

export default Accueil;
