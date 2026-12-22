
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  User,
  Mail,
  Phone,
  CheckCircle,
} from "lucide-react";

import EntetePublic from "../components/EntetePublic.jsx";
import PiedDePage from "../components/PiedDePage.jsx";
import { requeteAPI } from "../services/api.js";

export default function Reservation() {
  const [parametres] = useSearchParams();
  const navigate = useNavigate();

  const chambre_id = Number(parametres.get("chambre_id"));

  const [formulaire, setFormulaire] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    date_arrivee: parametres.get("date_arrivee") || "",
    date_depart: parametres.get("date_depart") || "",
  });

  const [message, setMessage] = useState("");
  const [chargement, setChargement] = useState(false);
  const [succes, setSucces] = useState(false);

  function modifier(e) {
    setFormulaire({
      ...formulaire,
      [e.target.name]: e.target.value,
    });
  }

  async function envoyer(e) {
    e.preventDefault();
    setMessage("");

    if (!chambre_id) {
      setMessage("Aucune chambre sélectionnée.");
      return;
    }

    if (formulaire.date_depart <= formulaire.date_arrivee) {
      setMessage("La date de départ doit être après la date d'arrivée.");
      return;
    }

    setChargement(true);

    try {
      // Vérifier la disponibilité de la chambre
      const disponibles = await requeteAPI(
        `/reservations/disponibles?date_arrivee=${formulaire.date_arrivee}&date_depart=${formulaire.date_depart}`
      );

      const chambreDisponible = disponibles.some(
        (chambre) => chambre.id === chambre_id
      );

      if (!chambreDisponible) {
        throw new Error(
          "Cette chambre n'est plus disponible pour ces dates."
        );
      }

      // Rechercher le client ou le créer
      let client;

      const clients = await requeteAPI("/clients");

      client = clients.find(
        (element) =>
          element.email.toLowerCase() === formulaire.email.trim().toLowerCase()
      );

      if (!client) {
        client = await requeteAPI("/clients", {
          method: "POST",
          body: JSON.stringify({
            prenom: formulaire.prenom,
            nom: formulaire.nom,
            email: formulaire.email,
            telephone: formulaire.telephone,
          }),
        });
      }

      // Enregistrer la réservation
      await requeteAPI("/reservations", {
        method: "POST",
        body: JSON.stringify({
          client_id: client.id,
          chambre_id,
          date_arrivee: formulaire.date_arrivee,
          date_depart: formulaire.date_depart,
        }),
      });

      setSucces(true);
      setMessage("Votre réservation a été enregistrée avec succès !");

    } catch (erreur) {
      setMessage(erreur.message || "Une erreur est survenue.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <>
      <EntetePublic />

      <main className="page-reservation">

        <Link to="/hotels" className="retour-accueil">
          <ArrowLeft size={17} />
          Retour aux hôtels
        </Link>

        <div className="entete-reservation">
          <span className="surtitre-section">VOTRE SÉJOUR</span>
          <h1>Finaliser votre réservation</h1>
          <p>
            Renseignez vos informations pour effectuer votre réservation.
          </p>
        </div>

        <div className="conteneur-formulaire-reservation">

          {succes ? (
            <div className="reservation-succes">
              <CheckCircle size={55} />
              <h2>Réservation réussie !</h2>
              <p>{message}</p>

              <Link to="/" className="bouton-reserver">
                Retour à l'accueil
              </Link>
            </div>
          ) : (
            <form onSubmit={envoyer} className="formulaire-reservation">

              <h2>Informations personnelles</h2>

              <div className="grille-formulaire-reservation">

                <div>
                  <label>Prénom</label>
                  <div className="champ-avec-icone">
                    <User size={18} />
                    <input
                      type="text"
                      name="prenom"
                      placeholder="Votre prénom"
                      value={formulaire.prenom}
                      onChange={modifier}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label>Nom</label>
                  <div className="champ-avec-icone">
                    <User size={18} />
                    <input
                      type="text"
                      name="nom"
                      placeholder="Votre nom"
                      value={formulaire.nom}
                      onChange={modifier}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label>Adresse e-mail</label>
                  <div className="champ-avec-icone">
                    <Mail size={18} />
                    <input
                      type="email"
                      name="email"
                      placeholder="exemple@email.com"
                      value={formulaire.email}
                      onChange={modifier}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label>Téléphone</label>
                  <div className="champ-avec-icone">
                    <Phone size={18} />
                    <input
                      type="tel"
                      name="telephone"
                      placeholder="Votre numéro"
                      value={formulaire.telephone}
                      onChange={modifier}
                      required
                    />
                  </div>
                </div>

              </div>

              <h2 className="titre-dates-reservation">
                Dates du séjour
              </h2>

              <div className="grille-formulaire-reservation">

                <div>
                  <label>Date d'arrivée</label>
                  <div className="champ-avec-icone">
                    <CalendarDays size={18} />
                    <input
                      type="date"
                      name="date_arrivee"
                      value={formulaire.date_arrivee}
                      min={new Date().toLocaleDateString("en-CA")}
                      onChange={modifier}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label>Date de départ</label>
                  <div className="champ-avec-icone">
                    <CalendarDays size={18} />
                    <input
                      type="date"
                      name="date_depart"
                      value={formulaire.date_depart}
                      min={formulaire.date_arrivee || new Date().toLocaleDateString("en-CA")}
                      onChange={modifier}
                      required
                    />
                  </div>
                </div>

              </div>

              {message && (
                <p className="message-reservation">{message}</p>
              )}

              <button
                type="submit"
                className="bouton-confirmer-reservation"
                disabled={chargement}
              >
                {chargement
                  ? "Enregistrement en cours..."
                  : "Confirmer ma réservation"}
              </button>

            </form>
          )}

        </div>
      </main>

      <PiedDePage />
    </>
  );
}
