
import { useEffect, useState } from "react";
import { requeteAPI } from "../services/api.js";

const formulaireVide = {
  hotel_id: "",
  numero: "",
  type: "",
  prix: "",
  capacity: "",
  description: "",
   image_url: "",
};

function Chambres() {
  const [chambres, setChambres] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [formulaire, setFormulaire] = useState(formulaireVide);
  const [chambreModifiee, setChambreModifiee] = useState(null);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  async function chargerDonnees() {
    try {
      const [donneesChambres, donneesHotels] = await Promise.all([
        requeteAPI("/chambres"),
        requeteAPI("/hotels"),
      ]);

      setChambres(donneesChambres);
      setHotels(donneesHotels);
    } catch (e) {
      setErreur(e.message);
    }
  }

  useEffect(() => {
    chargerDonnees();
  }, []);

  function modifierChamp(e) {
    setFormulaire({
      ...formulaire,
      [e.target.name]: e.target.value,
    });
  }

  function preparerModification(chambre) {
    setChambreModifiee(chambre.id);

    setFormulaire({
      hotel_id: String(chambre.hotel?.id || ""),
      numero: chambre.numero || "",
      type: chambre.type || "",
      prix: chambre.prix || "",
      capacity: chambre.capacity || "",
      description: chambre.description || "",
    });

    setMessage("");
    setErreur("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function annulerModification() {
    setChambreModifiee(null);
    setFormulaire(formulaireVide);
  }

  async function enregistrer(e) {
    e.preventDefault();
    setChargement(true);
    setErreur("");
    setMessage("");

    const donnees = {
      hotel_id: Number(formulaire.hotel_id),
      numero: formulaire.numero,
      type: formulaire.type,
      prix: Number(formulaire.prix),
      capacity: Number(formulaire.capacity),
      description: formulaire.description,
      image_url: formulaire.image_url,

    };

    try {
      if (chambreModifiee) {
        await requeteAPI(`/chambres/${chambreModifiee}`, {
          method: "PUT",
          body: JSON.stringify(donnees),
        });

        setMessage("Chambre modifiée avec succès.");
      } else {
        await requeteAPI("/chambres", {
          method: "POST",
          body: JSON.stringify(donnees),
        });

        setMessage("Chambre ajoutée avec succès.");
      }

      setFormulaire(formulaireVide);
      setChambreModifiee(null);
      await chargerDonnees();
    } catch (e) {
      setErreur(e.message || "Impossible d'enregistrer la chambre.");
    } finally {
      setChargement(false);
    }
  }

  async function supprimerChambre(id) {
    if (!window.confirm("Voulez-vous vraiment supprimer cette chambre ?")) {
      return;
    }

    setErreur("");
    setMessage("");

    try {
      await requeteAPI(`/chambres/${id}`, {
        method: "DELETE",
      });

      setMessage("Chambre supprimée avec succès.");

      if (chambreModifiee === id) {
        annulerModification();
      }

      await chargerDonnees();
    } catch (e) {
      setErreur(e.message || "Impossible de supprimer la chambre.");
    }
  }

  return (
    <div className="gestion-chambres">
      <div className="titre-page">
        <h1>Gestion des chambres</h1>
        <p>Ajoutez et gérez les chambres de vos hôtels.</p>
      </div>

      <form className="formulaire-chambre" onSubmit={enregistrer}>
        <h2>
          {chambreModifiee ? "Modifier une chambre" : "Ajouter une chambre"}
        </h2>

        <div className="grille-formulaire-chambre">
          <div>
            <label>Hôtel *</label>
            <select
              name="hotel_id"
              value={formulaire.hotel_id}
              onChange={modifierChamp}
              required
            >
              <option value="">Sélectionner un hôtel</option>

              {hotels.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Numéro de chambre *</label>
            <input
              name="numero"
              value={formulaire.numero}
              onChange={modifierChamp}
              placeholder="Ex : 101"
              required
            />
          </div>

          <div>
            <label>Type de chambre *</label>
            <select
              name="type"
              value={formulaire.type}
              onChange={modifierChamp}
              required
            >
              <option value="">Sélectionner un type</option>
              <option value="Simple">Simple</option>
              <option value="Double">Double</option>
              <option value="Suite">Suite</option>
              <option value="Familiale">Familiale</option>
              <option value="Deluxe">Deluxe</option>
            </select>
          </div>

          <div>
            <label>Prix par nuit (FCFA) *</label>
            <input
              type="number"
              name="prix"
              min="1"
              value={formulaire.prix}
              onChange={modifierChamp}
              placeholder="Ex : 25000"
              required
            />
          </div>

          <div>
            <label>Capacité (personnes) *</label>
            <input
              type="number"
              name="capacity"
              min="1"
              value={formulaire.capacity}
              onChange={modifierChamp}
              placeholder="Ex : 2"
              required
            />
          </div>
        <div className="champ-formulaire">
            <label>Lien de l'image</label>
            <input
                type="url"
                name="image_url"
                value={formulaire.image_url}
                onChange={gererChangement}
                placeholder="https://exemple.com/image.jpg"
            />
        </div>
          <div className="champ-large-chambre">
            <label>Description</label>
            <textarea
              name="description"
              value={formulaire.description}
              onChange={modifierChamp}
              rows="3"
              placeholder="Description de la chambre..."
            />
          </div>
        </div>

        {erreur && <p className="alerte-erreur">{erreur}</p>}
        {message && <p className="alerte-succes">{message}</p>}

        <div className="actions-formulaire-chambre">
          <button type="submit" disabled={chargement || hotels.length === 0}>
            {chargement
              ? "Enregistrement..."
              : chambreModifiee
                ? "Enregistrer les modifications"
                : "Ajouter la chambre"}
          </button>

          {chambreModifiee && (
            <button type="button" onClick={annulerModification}>
              Annuler
            </button>
          )}
        </div>

        {hotels.length === 0 && (
          <p className="alerte-erreur">
            Ajoutez d'abord un hôtel avant de créer une chambre.
          </p>
        )}
        
      </form>

      <section className="liste-chambres">
        <h2>Liste des chambres ({chambres.length})</h2>

        {chambres.length === 0 ? (
          <p>Aucune chambre enregistrée pour le moment.</p>
        ) : (
          <div className="tableau-chambres">
            <table>
              <thead>
                <tr>
                  <th>Numéro</th>
                  <th>Hôtel</th>
                  <th>Type</th>
                  <th>Prix / nuit</th>
                  <th>Capacité</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {chambres.map((chambre) => (
                  <tr key={chambre.id}>
                    <td>{chambre.numero}</td>
                    <td>{chambre.hotel?.name || "Hôtel inconnu"}</td>
                    <td>{chambre.type}</td>
                    <td>
                      {Number(chambre.prix).toLocaleString("fr-FR")} FCFA
                    </td>
                    <td>{chambre.capacity} personne(s)</td>
                    <td>
                      <div className="actions-hotel">
                        <button
                          type="button"
                          onClick={() => preparerModification(chambre)}
                        >
                          Modifier
                        </button>

                        <button
                          type="button"
                          onClick={() => supprimerChambre(chambre.id)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Chambres;
