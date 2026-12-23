import Entete from "./Entete";
import ListePrix from "./ListePrix";
import Pizza from "./Pizza";
import Commandes from "./Commandes";
import { useState } from "react";

function App() {

  const [commandesListe, setCommandes] = useState([]);

  function ajoutCommande(nouvCommande) {
    const nouvListe = [];

    nouvListe.push(nouvCommande);

    for (let i = 0; i < commandesListe.length; i++) {
      nouvListe.push(commandesListe[i]);
    }

    setCommandes(nouvListe);
  }

  function suppCommande(id) {
    const nouvListe = [];

    // Créer une nouvelle liste sans ajouter la ligne dont 
    // le bouton supprimer a été cliqué 
    for (let i = 0; i < commandesListe.length; i++) {
      if (commandesListe[i].id !== id) {
        nouvListe.push(commandesListe[i]);
      }
    }

    setCommandes(nouvListe);
  }

  return (
    <>
      <div className="conteneur">
        <Entete />
        <ListePrix />
        <Pizza ajoutCommande={ajoutCommande} />
        <Commandes commandesListe={commandesListe} suppCommande={suppCommande} />
      </div>
    </>
  )
}

export default App
