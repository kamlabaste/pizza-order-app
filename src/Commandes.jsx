import stoneOven from "./images/stone-oven.svg"

function Commandes({ commandesListe, suppCommande }) {
    return (
        <section className="commandes">
            <h2>Commandes</h2>

            {commandesListe.length === 0 && (
                <div className="stone-oven">
                    <img src={stoneOven} alt="" />
                    <p>The oven's hot ! What can we get you ?</p>
                </div>
            )}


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