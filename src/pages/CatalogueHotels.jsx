
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, Search, Building2, ArrowLeft } from "lucide-react";

import EntetePublic from "../components/EntetePublic.jsx";
import PiedDePage from "../components/PiedDePage.jsx";
import { requeteAPI } from "../services/api.js";

export default function CatalogueHotels() {
  const [parametres, setParametres] = useSearchParams();

  const [hotels, setHotels] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  const [ville, setVille] = useState(parametres.get("ville") || "");
  const [dateArrivee, setDateArrivee] = useState(
    parametres.get("date_arrivee") || ""
  );
  const [dateDepart, setDateDepart] = useState(
    parametres.get("date_depart") || ""
  );

  useEffect(() => {
    async function chargerHotels() {
      setChargement(true);
      setErreur("");

      try {
        const tousLesHotels = await requeteAPI("/hotels");

        let hotelsFiltres = tousLesHotels;

        // Filtrer par ville
        if (ville.trim()) {
          hotelsFiltres = hotelsFiltres.filter((hotel) =>
            hotel.city.toLowerCase().includes(ville.trim().toLowerCase())
          );
        }

        // Filtrer par disponibilité si les deux dates sont renseignées
        if (dateArrivee && dateDepart) {
          const chambresDisponibles = await requeteAPI(
            `/reservations/disponibles?date_arrivee=${dateArrivee}&date_depart=${dateDepart}`
          );

          const identifiantsHotelsDisponibles = [
            ...new Set(
              chambresDisponibles.map((chambre) => chambre.hotel?.id)
            ),
          ];

          hotelsFiltres = hotelsFiltres.filter((hotel) =>
            identifiantsHotelsDisponibles.includes(hotel.id)
          );
        }

        setHotels(hotelsFiltres);
      } catch (erreur) {
        setErreur(erreur.message || "Impossible de charger les hôtels.");
      } finally {
        setChargement(false);
      }
    }

    chargerHotels();
  }, [parametres]);

  function lancerRecherche(e) {
    e.preventDefault();

    if (dateArrivee && dateDepart && dateDepart <= dateArrivee) {
      setErreur("La date de départ doit être après la date d'arrivée.");
      return;
    }

    const nouveauxParametres = {};

    if (ville.trim()) nouveauxParametres.ville = ville.trim();
    if (dateArrivee) nouveauxParametres.date_arrivee = dateArrivee;
    if (dateDepart) nouveauxParametres.date_depart = dateDepart;

    setParametres(nouveauxParametres);
  }

  return (
    <>
      <EntetePublic />

      <main className="catalogue-public">
        <div className="catalogue-introduction">
          <Link to="/" className="retour-accueil">
            <ArrowLeft size={17} />
            Retour à l'accueil
          </Link>

          <span className="surtitre-section">NOS ÉTABLISSEMENTS</span>
          <h1>Trouvez votre prochain hôtel</h1>
          <p>
            Explorez les établissements et choisissez celui qui correspond
            à votre séjour.
          </p>
        </div>

        <form className="recherche-catalogue" onSubmit={lancerRecherche}>
          <div>
            <label>Ville ou destination</label>
            <input
              type="text"
              placeholder="Ex : Cotonou"
              value={ville}
              onChange={(e) => setVille(e.target.value)}
            />
          </div>

          <div>
            <label>Date d'arrivée</label>
            <input
              type="date"
              value={dateArrivee}
              onChange={(e) => setDateArrivee(e.target.value)}
            />
          </div>

          <div>
            <label>Date de départ</label>
            <input
              type="date"
              min={dateArrivee || undefined}
              value={dateDepart}
              onChange={(e) => setDateDepart(e.target.value)}
            />
          </div>

          <button type="submit">
            <Search size={18} />
            Rechercher
          </button>
        </form>

        <div className="resultats-catalogue">
          <div className="resultats-entete">
            <h2>Hôtels disponibles</h2>
            {!chargement && (
              <span>{hotels.length} établissement(s)</span>
            )}
          </div>

          {chargement && (
            <p className="etat-catalogue">Chargement des hôtels...</p>
          )}

          {!chargement && erreur && (
            <p className="erreur-catalogue">{erreur}</p>
          )}

          {!chargement && !erreur && hotels.length === 0 && (
            <div className="aucun-hotel">
              <Building2 size={40} />
              <h3>Aucun hôtel trouvé</h3>
              <p>
                Essayez une autre ville ou une autre période de séjour.
              </p>
            </div>
          )}

          {!chargement && !erreur && hotels.length > 0 && (
            <div className="grille-catalogue">
              {hotels.map((hotel) => (
                <article className="carte-catalogue" key={hotel.id}>
                  {hotel.image_url ? (
                    <img src={hotel.image_url} alt={hotel.name} />
                  ) : (
                    <div className="image-catalogue-vide">
                      <Building2 size={45} />
                    </div>
                  )}

                  <div className="contenu-carte-catalogue">
                    <span className="localisation-catalogue">
                      <MapPin size={15} />
                      {hotel.city}
                    </span>

                    <h3>{hotel.name}</h3>

                    <p className="adresse-catalogue">{hotel.address}</p>

                    <p className="description-catalogue">
                      {hotel.description || "Découvrez cet établissement."}
                    </p>

                    <Link
                        to={`/hotels/${hotel.id}?date_arrivee=${dateArrivee}&date_depart=${dateDepart}`}
                        >
                        Voir les détails
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <PiedDePage />
    </>
  );
}
