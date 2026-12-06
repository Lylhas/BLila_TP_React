const handleClick = () => {
    alert('Tu');
};

const Button = () => {
    return (
        <button onClick={handleClick}>Découvrir mon profil</button>
    );
};

export default Button;