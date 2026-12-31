import { useState } from "react";
import pizzaSlice from "./images/pizza-header.svg";

function Pizza({ ajoutCommande }) {
    const [viande, setViande] = useState(""); // user can choose one meat
    const [legume, setLegume] = useState([]); // user can choose multiple vegetables
    const [format, setFormat] = useState("");
    const [genID, setGenID] = useState(1); // compteur pour générer les id en commençant par 1
    const [errMess, setErrMess] = useState("");

    const meatList = [
        { id: 1, name: "Pepperoni" },
        { id: 2, name: "Chicken" },
        { id: 3, name: "Beef" },
        { id: 4, name: "Shrimp" }
    ];

    const vegeList = [
        { id: 1, name: "Onion" },
        { id: 2, name: "Bell Pepper" },
        { id: 3, name: "Olives" },
        { id: 4, name: "Mushroom" }
    ];

    const formatList = [
        { id: 1, name: "Small", size: "35%" },
        { id: 2, name: "Medium", size: "55%" },
        { id: 3, name: "Large", size: "75%" }
    ];

    // Manage the vegetables list for submitOrder()
    function toggleVeg(selectedVeg) {
        const nouvListe = [];

        if (!legume.includes(selectedVeg)) {
            // Selected, copy the other vegetables and add the selected one.
            for (const vegetable of legume) {
                nouvListe.push(vegetable);
            }
            nouvListe.push(selectedVeg);
        } else {
            // Unselected : copy the others vegetables, except the unselected one.
            for (const vegetable of legume) {
                if (vegetable !== selectedVeg) {
                    nouvListe.push(vegetable);
                }
            }
        }

        setLegume(nouvListe);
    }

    function formatDate(date) {
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        return date.getFullYear() + "|" + month + "|" + day + "|" + hours + ":" + minutes;
    }

    function submitOrder() {
        const garnListe = []; // 

        // One format and one meat or vegetable must be checked before ordering
        if (format === "" || (viande === "" && legume.length <= 0)) {
            setErrMess("Veuillez choisir un format et au moins une garniture.");
            return;
        }

        // Add the meat selected
        if (viande !== "") {
            garnListe.push(viande);
        }

        // Add every vegetables selected
        for (let i = 0; i < legume.length; i++) {
            garnListe.push(legume[i]);
        }

        // Create a new order
        const nouvCommande = {
            id: genID,
            date: formatDate(new Date()),
            format: format,
            garnitures: garnListe,
        };

        // Add order to 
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
                {/* ------------------------- MEAT SECTION ------------------------- */}
                <div className="viandes">
                <h3>Choice of Meat :</h3>
                    {/* One choice of meat */}
                    {meatList.map((x) => (
                        <label key={x.id}>
                            <input type="radio" name="meat" checked={viande === x.name}
                                onChange={() => setViande(x.name)} />
                            {x.name}
                        </label>
                    ))}
                </div>
                {/* ------------------------- VEGETABLES SECTION ------------------------- */}
                <div className="legumes">
                <h3>Choice of Vegetables :</h3>
                    {/* Multiple choice of vegetables */}
                    {vegeList.map((x) => (
                        <label key={x.id}>
                            <input type="checkbox" name="vegetable"
                                checked={legume.includes(x.name)} onChange={() => toggleVeg(x.name)} />
                            {x.name}
                        </label>
                    ))}
                </div>
            </div>
            {/* ------------------------- FORMAT SECTION ------------------------- */}
            <h2>Format</h2>
            <div className="format">
                {/* One choice of format */}
                {formatList.map((x) => (
                    <label key={x.id}>
                        <input type="radio" name="format" checked={format === x.name}
                            onChange={() => setFormat(x.name)} />
                        <img src={pizzaSlice} alt="" style={{ height: x.size }} />
                        {x.name}
                    </label>
                ))}
            </div>
            {/* Order button: add the  */}
            <button onClick={submitOrder} >Commander</button>

            {/* Display an error message when no format selected */}
            <div className="error-zone">
                {errMess != "" && <p className="error-message">{errMess}</p>}
            </div>

        </section>
    );
}

export default Pizza;