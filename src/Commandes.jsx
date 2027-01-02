import { AnimatePresence, motion } from "motion/react";
import stoneOven from "./images/stone-oven-edit.svg";
import fireAnim from "./images/fire-animated.svg";

function Commandes({ commandesListe, suppCommande }) {

    return (
        <section className="commandes">
            <h2>Commandes</h2>

            <AnimatePresence mode="wait">
                {commandesListe.length === 0 ? (
                    <motion.div key="oven" className="stone-oven"
                        exit={{ opacity: 0 }} transition={{ delay: 1 }}>
                        <motion.div exit={{ scale: 1.2 }} transition={{ delay: 0.8, duration: 0.4 }} >

                            <motion.img className="fire" src={fireAnim} alt=""
                                initial={{ opacity: 0 }} exit={{ opacity: 1 }} />
                            <img className="oven" src={stoneOven} alt="" />

                        </motion.div>
                        <p>The oven's hot ! What can we get you ?</p>
                    </motion.div>
                ) : (
                    <ul>
                        <AnimatePresence propagate>
                            {commandesListe.map((x) => (
                                <motion.li key={x.id} layout
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ duration: 0.4 }}>
                                    {x.date} - "{x.format}" Pizza "{x.garnitures.join(" - ")}"
                                    <button onClick={() => suppCommande(x.id)}>Supprimer</button>
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </ul>
                )}
            </AnimatePresence>
        </section>
    );
}

export default Commandes;