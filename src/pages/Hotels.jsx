
import { useEffect, useState } from "react";
import { requeteAPI } from "../services/api.js";

const formulaireVide = {
  name: "",
  address: "",
  city: "",
  description: "",
  image_url: "",
};

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [formulaire, setFormulaire] = useState(formulaireVide);
  const [hotelModifie, setHotelModifie] = useState(null);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  async function chargerHotels() {
    try {
      const donnees = await requeteAPI("/hotels");
      setHotels(donnees);
    } catch (e) {
      setErreur(e.message);
    }
  }

  useEffect(() => {
    chargerHotels();
  }, []);

  function modifierChamp(e) {
    setFormulaire({
      ...formulaire,
      [e.target.name]: e.target.value,
    });
  }

  function preparerModification(hotel) {
    setHotelModifie(hotel.id);
    setFormulaire({
      name: hotel.name || "",
      address: hotel.address || "",
      city: hotel.city || "",
      description: hotel.description || "",
      image_url: hotel.image_url || "",
    });
    setMessage("");
    setErreur("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function annulerModification() {
    setHotelModifie(null);
    setFormulaire(formulaireVide);
  }

  async function enregistrer(e) {
    e.preventDefault();
    setChargement(true);
    setErreur("");
    setMessage("");

    try {
      if (hotelModifie) {
        await requeteAPI(`/hotels/${hotelModifie}`, {
          method: "PUT",
          body: JSON.stringify(formulaire),
        });
        setMessage("Hôtel modifié avec succès.");
      } else {
        await requeteAPI("/hotels", {
          method: "POST",
          body: JSON.stringify(formulaire),
        });
        setMessage("Hôtel ajouté avec succès.");
      }

      setFormulaire(formulaireVide);
      setHotelModifie(null);
      await chargerHotels();
    } catch (e) {
      setErreur(e.message || "Impossible d'enregistrer l'hôtel.");
    } finally {
      setChargement(false);
    }
  }

  async function supprimerHotel(id) {
    if (!window.confirm("Voulez-vous vraiment supprimer cet hôtel ?")) {
      return;
    }

    setErreur("");
    setMessage("");

    try {
      await requeteAPI(`/hotels/${id}`, {
        method: "DELETE",
      });

      setMessage("Hôtel supprimé avec succès.");
      if (hotelModifie === id) {
        annulerModification();
      }
      await chargerHotels();
    } catch (e) {
      setErreur(e.message || "Impossible de supprimer cet hôtel.");
    }
  }

  return (
    <div className="gestion-hotels">
      <div className="titre-page">
        <h1>Gestion des hôtels</h1>
        <p>Ajoutez et gérez les hôtels de SALVADOR.</p>
      </div>

      <form className="formulaire-hotel" onSubmit={enregistrer}>
        <h2>{hotelModifie ? "Modifier l'hôtel" : "Ajouter un hôtel"}</h2>

        <div className="grille-formulaire-hotel">
          <div>
            <label>Nom de l'hôtel *</label>
            <input
              name="name"
              value={formulaire.name}
              onChange={modifierChamp}
              placeholder="Ex : Hôtel du Lac"
              required
            />
          </div>

          <div>
            <label>Ville *</label>
            <input
              name="city"
              value={formulaire.city}
              onChange={modifierChamp}
              placeholder="Ex : Cotonou"
              required
            />
          </div>

          <div className="champ-large">
            <label>Adresse *</label>
            <input
              name="address"
              value={formulaire.address}
              onChange={modifierChamp}
              placeholder="Adresse de l'hôtel"
              required
            />
          </div>

          <div className="champ-large">
            <label>URL de l'image</label>
            <input
              name="image_url"
              type="url"
              value={formulaire.image_url}
              onChange={modifierChamp}
              placeholder="https://exemple.com/image.jpg"
            />
          </div>

          <div className="champ-large">
            <label>Description</label>
            <textarea
              name="description"
              value={formulaire.description}
              onChange={modifierChamp}
              placeholder="Présentez brièvement cet hôtel..."
              rows="3"
            />
          </div>
        </div>

        {erreur && <p className="alerte-erreur">{erreur}</p>}
        {message && <p className="alerte-succes">{message}</p>}

        <div className="actions-formulaire-hotel">
          <button type="submit" disabled={chargement}>
            {chargement
              ? "Enregistrement..."
              : hotelModifie
                ? "Enregistrer les modifications"
                : "Ajouter l'hôtel"}
          </button>

          {hotelModifie && (
            <button type="button" onClick={annulerModification}>
              Annuler
            </button>
          )}
        </div>
      </form>

      <section className="liste-hotels">
        <h2>Liste des hôtels ({hotels.length})</h2>

        {hotels.length === 0 ? (
          <p>Aucun hôtel enregistré pour le moment.</p>
        ) : (
          <div className="grille-hotels-admin">
            {hotels.map((hotel) => (
              <article className="carte-hotel-admin" key={hotel.id}>
                {hotel.image_url && (
                  <img src={hotel.image_url} alt={hotel.name} />
                )}

                <div className="contenu-carte-hotel">
                  <h3>{hotel.name}</h3>
                  <p>{hotel.city}</p>
                  <p>{hotel.address}</p>
                  <p>{hotel.description}</p>

                  <div className="actions-hotel">
                    <button
                      type="button"
                      onClick={() => preparerModification(hotel)}
                    >
                      Modifier
                    </button>

                    <button
                      type="button"
                      onClick={() => supprimerHotel(hotel.id)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Hotels;
