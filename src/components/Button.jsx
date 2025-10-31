function Button({ text, onClick }) {
    return (
        <button onClick={onClick} style={{ margin: "10px", padding: "8px 12px" }}> {text}</button>

    );

}
export default Button;