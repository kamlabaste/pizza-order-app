import "./style.css";

function Commandes({ commandesListe, suppCommande }) {
    return (
        <section className="commandes">
            <h2>Commandes</h2>
            <ul>
                {commandesListe.map((x) => (
                    <li key={x.id}>
                        {x.date} - "{x.format}" Pizza "{x.garnitures.join(" - ")}"
                        <button onClick={() => suppCommande(x.id)}>Supprimer</button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Commandes;