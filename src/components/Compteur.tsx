import {useState} from "react";
export default function Compteur() {
    const [score, setScore] = useState(0);

    const augmenter = () => {
        setScore(score + 1);
        console.log(score);
    };

    return (
        <div className="border p-4 rounded flex flex-col border-4">
            <p className="flex justify-center">Score: {score}</p>
            <button onClick={augmenter} className="flex justify-center">Augmenter</button>
            {score == 5 ? (
                <p className="flex justify-center">Félicitation ! vous avez vaincu Mr.President</p>
            ) : (
                <p></p>
            )}
            {score == 10 ? (
                <p className="flex justify-center">Félicitation ! vous avez vaincu Rhune</p>
            ) : (
                <p></p>
            )}
            {score == 15 ? (
                <p className="flex justify-center">Félicitation ! vous avez vaincu Melo</p>
            ) : (
                <p></p>
            )}
            {score == 20 ? (
                <p className="flex justify-center">Félicitation ! vous avez vaincu Saga, la Kabbale est à présente libre</p>
            ) : (
                <p></p>
            )}
        </div>
    );}