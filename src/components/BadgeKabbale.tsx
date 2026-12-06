const BadgeKabbale = ({ nom, initie = false }: { nom: string; initie?: boolean }) => {
    return (
        <div className="p-4 bg-slate-800 text-white rounded-xl border border-slate-700">
            <h3 className="text-lg font-bold text-yellow-400">{nom}</h3>
            <p className="text-sm text-slate-300">
                {initie ? "Initié" : "N'est pas initié"}
            </p>
        </div>
    );
};

export default BadgeKabbale