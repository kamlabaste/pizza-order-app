import { useState } from "react";

function Pizza({ ajoutCommande }) {
    const [viande, setViande] = useState("");
    const [legume, setLegume] = useState([]);
    const [format, setFormat] = useState("");
    const [genID, setGenID] = useState(1); // compteur pour générer les id en commençant par 1
    const [errMess, setErrMess] = useState("");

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

        // One format and a meat must be checked before ordering
        if (format === "" || viande === "") {
            setErrMess("Veuillez choisir au moins un format et une viande");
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

            <h2>Format</h2>

            <table className="format">
                <tbody>
                    <tr>
                        <td>
                            <input type="radio" id="petite" name="format" value="petite"
                                checked={format === "Petite"} onChange={() => setFormat("Petite")} />
                        </td>
                        <td>
                            <label htmlFor="petite">Petite</label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="radio" id="moyenne" name="format" value="moyenne"
                                checked={format === "Moyenne"} onChange={() => setFormat("Moyenne")} />
                        </td>
                        <td>
                            <label htmlFor="moyenne">Moyenne</label>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <input type="radio" id="grande" name="format" value="grande"
                                checked={format === "Grande"} onChange={() => setFormat("Grande")} />
                        </td>
                        <td>
                            <label htmlFor="grande">Grande</label>
                        </td>
                    </tr>
                </tbody>
            </table>

            <button onClick={commander} >Commander</button>

            <div className="error-zone">
                {errMess != "" && <p className="error-message">{errMess}</p>}
            </div>
        </section>
    );
}

export default Pizza;