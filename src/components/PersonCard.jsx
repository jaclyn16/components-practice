function PersonCard({ name, age, occupation }) {
    return (
        <div>
            <h3>{name}</h3>
            <p>Age: {age}</p>
            <p>Occupation: {occupation}</p>
        </div>
    );
}
export default PersonCard;
