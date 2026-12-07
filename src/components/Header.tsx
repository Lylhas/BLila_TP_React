import Nav from "./Nav"

const Header = () => {
    return (
        <header>
            <div className="align-items-center justify-content-center text-center p-4">
                <h1 className="text-4xl font-bold">Bienvenue sur l'application KABBALE</h1>
                <Nav />
            </div>
            
        </header>
    )
}
export default Header