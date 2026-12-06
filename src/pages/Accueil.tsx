import Footer from "../components/Footer";
import Kabbaldex from "../components/Kabbaldex";
import Compteur from "../components/Compteur";
import SignupForm from "../components/SignupForm";
const Accueil = () => {
    return (
        <div className="flex flex-col h-screen">
            <header className="align-items-center justify-content-center text-center p-4">
                <h1 className="text-4xl font-bold">Bienvenue sur l'application KABBALE</h1>
            </header>
            <section className="flex flex-row flex-wrap m-auto justify-center">
                <Kabbaldex />
            </section>
            <section>
                <SignupForm />
            </section>
            <section className="flex flex-row flex-wrap m-auto justify-center">
                <Compteur />
            </section>
            <Footer />
        </div>
    );
};

export default Accueil;