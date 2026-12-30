import { useState } from "react";
import pizzaSlice from "./images/pizza-header.svg";

function Pizza({ ajoutCommande }) {
    const [viande, setViande] = useState("");
    const [legume, setLegume] = useState([]);
    const [format, setFormat] = useState("");
    const [genID, setGenID] = useState(1); // compteur pour générer les id en commençant par 1
    const [errMess, setErrMess] = useState("");

    const meatList = [
        { id: 1, name: "Pepeperoni" },
        { id: 2, name: "Chicken" },
        { id: 3, name: "Beef" },
        { id: 4, name: "Shrimp" }
    ];

    const vegeList = [
        { id: 1, name: "Pepeperoni" },
        { id: 1, name: "Chicken" },
        { id: 1, name: "Beef" },
        { id: 1, name: "Shrimp" }
    ];

    const formatList = [
        { id: 1, name: "Small", size: "35%" },
        { id: 2, name: "Medium", size: "55%" },
        { id: 3, name: "Large", size: "75%" }
    ];

    function ajoutLegume(nomLegume) {
        const nouvListe = [];

        if (legume.includes(nomLegume)) {
            for (let i = 0; i < legume.length; i++) {
                if (legume[i] !== nomLegume) {
                    nouvListe.push(legume[i]);
                }
            }
        } else {
            for (let i = 0; i < legume.length; i++) {
                nouvListe.push(legume[i]);
            }
            nouvListe.push(nomLegume);
        }
        setLegume(nouvListe);
    }

    function formatDate(date) {
        const mois = String(date.getMonth() + 1).padStart(2, "0");
        const jour = String(date.getDate()).padStart(2, "0");
        const heures = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        return date.getFullYear() + "-" + mois + "-" + jour + " " + heures + ":" + minutes;
    }

    function commander() {
        const garnListe = [];

        // One format and one meat or vegetable must be checked before ordering
        if (format === "" || (viande === "" && legume.length <= 0)) {
            setErrMess("Veuillez choisir un format et au moins une garniture.");
            return;
        }

        if (viande !== "") {
            garnListe.push(viande);
        }

        for (let i = 0; i < legume.length; i++) {
            garnListe.push(legume[i]);
        }

        const nouvCommande = {
            id: genID,
            date: formatDate(new Date()),
            format: format,
            garnitures: garnListe,
        };

        ajoutCommande(nouvCommande);

        setGenID(genID + 1);

        // Re-initialise les valeurs
        setViande("");
        setLegume([]);
        setFormat("");
        setErrMess("");

    }

    return (
        <section className="pizza">
            <h2>Garniture</h2>

            <div className="garniture">
                {/* ------------------------- MEATS SECTION ------------------------- */}
                <div className="viandes">
                    {/* Un seule choix de garniture de viande  */}
                    <label htmlFor="pepperoni">
                        <input type="radio" id="pepperoni" name="viande" value="pepperoni"
                            checked={viande === "Pepperoni"} onChange={() => setViande("Pepperoni")} />
                        Pepperoni
                    </label>
                    <label htmlFor="poulet">
                        <input type="radio" id="poulet" name="viande" value="poulet"
                            checked={viande === "Poulet"} onChange={() => setViande("Poulet")} />
                        Poulet
                    </label>
                    <label htmlFor="boeuf">
                        <input type="radio" id="boeuf" name="viande" value="boeuf"
                            checked={viande === "Viande"} onChange={() => setViande("Viande")} />
                        Viande
                    </label>
                    <label htmlFor="crevette">
                        <input type="radio" id="crevette" name="viande" value="crevette"
                            checked={viande === "Crevette"} onChange={() => setViande("Crevette")} />
                        Crevette
                    </label>
                </div>
                {/* ------------------------- VEGETABLES SECTION ------------------------- */}
                <div className="legumes">
                    {/* Plusieurs choix de garniture légumes */}
                    <label htmlFor="oignon">
                        <input type="checkbox" id="oignon" name="oignon"
                            checked={legume.includes("Oignon")} onChange={() => ajoutLegume("Oignon")} />
                        Oignon
                    </label>
                    <label htmlFor="poivron">
                        <input type="checkbox" id="poivron" name="poivron"
                            checked={legume.includes("Poivron")} onChange={() => ajoutLegume("Poivron")} />
                        Poivron
                    </label>
                    <label htmlFor="olives">
                        <input type="checkbox" id="olives" name="olives"
                            checked={legume.includes("Olives")} onChange={() => ajoutLegume("Olives")} />
                        Olives
                    </label>
                    <label htmlFor="champignon">
                        <input type="checkbox" id="champignon" name="champignon"
                            checked={legume.includes("Champignon")} onChange={() => ajoutLegume("Champignon")} />
                        Champignon
                    </label>
                </div>
            </div>

            {/* ------------------------- FORMAT SECTION ------------------------- */}
            <h2>Format</h2>
            {/* Display format selection */}
            <div className="format">
                {formatList.map((x) => (
                    <label key={x.id}>
                        <input type="radio" name="format" checked={format === x.name}
                            onChange={() => setFormat(x.name)} />
                        <img src={pizzaSlice} alt="" style={{ height: x.size }} />
                        {x.name}
                    </label>
                ))}
            </div>

            <button onClick={commander} >Commander</button>

            {/* Display an error message when no format selected */}
            <div className="error-zone">
                {errMess != "" && <p className="error-message">{errMess}</p>}
            </div>

        </section>
    );
}

export default Pizza;