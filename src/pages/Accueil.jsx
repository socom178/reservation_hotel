import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  CalendarDays,
  ArrowRight,
  Building2,
  ShieldCheck,
  Clock,
} from "lucide-react";

import EntetePublic from "../components/EntetePublic.jsx";
import PiedDePage from "../components/PiedDePage.jsx";
import { requeteAPI } from "../services/api.js";

export default function Accueil() {
  const navigate = useNavigate();

  const [hotels, setHotels] = useState([]);
  const [chargement, setChargement] = useState(true);

  const [recherche, setRecherche] = useState({
    ville: "",
    date_arrivee: "",
    date_depart: "",
  });

  useEffect(() => {
    async function chargerHotels() {
      try {
        const donnees = await requeteAPI("/hotels");
        setHotels(donnees);
      } catch (erreur) {
        console.error("Erreur de chargement des hôtels :", erreur);
      } finally {
        setChargement(false);
      }
    }

    chargerHotels();
  }, []);

  function rechercherHotels(e) {
    e.preventDefault();

    const parametres = new URLSearchParams();

    if (recherche.ville) {
      parametres.set("ville", recherche.ville);
    }

    if (recherche.date_arrivee) {
      parametres.set("date_arrivee", recherche.date_arrivee);
    }

    if (recherche.date_depart) {
      parametres.set("date_depart", recherche.date_depart);
    }

    navigate(`/hotels?${parametres.toString()}`);
  }

  return (
    <>
      <EntetePublic />

      <main>
        {/* Bannière principale */}
        <section className="banniere-accueil">
          <div className="contenu-banniere">
            <span className="surtitre">
              BIENVENUE SUR SALVADOR
            </span>

            <h1>
              Trouvez le séjour
              <br />
              qui vous ressemble.
            </h1>

            <p>
              Découvrez des hôtels, comparez les chambres
              et réservez votre prochain séjour en toute simplicité.
            </p>

            <a href="#recherche" className="bouton-principal">
              Trouver un hôtel
              <ArrowRight size={19} />
            </a>
          </div>
        </section>

        {/* Barre de recherche */}
        <section className="section-recherche" id="recherche">
          <form
            className="formulaire-recherche"
            onSubmit={rechercherHotels}
          >
            <div className="champ-recherche">
              <MapPin size={21} />

              <div>
                <label>Destination</label>
                <input
                  type="text"
                  placeholder="Ex : Cotonou"
                  value={recherche.ville}
                  onChange={(e) =>
                    setRecherche({
                      ...recherche,
                      ville: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="champ-recherche">
              <CalendarDays size={21} />

              <div>
                <label>Date d'arrivée</label>
                <input
                  type="date"
                  value={recherche.date_arrivee}
                  onChange={(e) =>
                    setRecherche({
                      ...recherche,
                      date_arrivee: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="champ-recherche">
              <CalendarDays size={21} />

              <div>
                <label>Date de départ</label>
                <input
                  type="date"
                  min={recherche.date_arrivee || undefined}
                  value={recherche.date_depart}
                  onChange={(e) =>
                    setRecherche({
                      ...recherche,
                      date_depart: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <button type="submit" className="bouton-recherche">
              <Search size={19} />
              Rechercher
            </button>
          </form>
        </section>

        {/* Présentation des hôtels */}
        <section className="section-hotels">
          <div className="entete-section">
            <div>
              <span className="surtitre-section">
                DÉCOUVREZ NOS ÉTABLISSEMENTS
              </span>
              <h2>Des hôtels à découvrir</h2>
              <p>
                Explorez les établissements disponibles sur SALVADOR.
              </p>
            </div>

            <Link to="/hotels" className="lien-section">
              Voir tous les hôtels
              <ArrowRight size={17} />
            </Link>
          </div>

          {chargement ? (
            <p className="message-chargement">
              Chargement des hôtels...
            </p>
          ) : hotels.length === 0 ? (
            <div className="message-vide">
              <Building2 size={35} />
              <h3>Aucun hôtel pour le moment</h3>
              <p>Les établissements apparaîtront ici prochainement.</p>
            </div>
          ) : (
            <div className="grille-hotels-public">
              {hotels.slice(0, 3).map((hotel) => (
                <article className="carte-hotel-public" key={hotel.id}>
                  {hotel.image_url ? (
                    <img
                      src={hotel.image_url}
                      alt={hotel.name}
                      className="image-hotel"
                    />
                  ) : (
                    <div className="image-hotel image-hotel-vide">
                      <Building2 size={45} />
                    </div>
                  )}

                  <div className="informations-hotel">
                    <span className="ville-hotel">
                      <MapPin size={15} />
                      {hotel.city}
                    </span>

                    <h3>{hotel.name}</h3>

                    <p>{hotel.description || "Découvrez cet établissement."}</p>

                    <Link
                      to={`/hotels/${hotel.id}`}
                      className="lien-hotel"
                    >
                      Découvrir l'hôtel
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Avantages */}
        <section className="section-avantages">
          <div className="entete-section">
            <div>
              <span className="surtitre-section">POURQUOI SALVADOR ?</span>
              <h2>Réserver devient plus simple</h2>
            </div>
          </div>

          <div className="grille-avantages">
            <article>
              <Building2 size={30} />
              <h3>Plusieurs établissements</h3>
              <p>
                Retrouvez différents hôtels depuis une seule plateforme.
              </p>
            </article>

            <article>
              <ShieldCheck size={30} />
              <h3>Une réservation simplifiée</h3>
              <p>
                Consultez les chambres et transmettez facilement
                votre demande de réservation.
              </p>
            </article>

            <article>
              <Clock size={30} />
              <h3>Gagnez du temps</h3>
              <p>
                Retrouvez rapidement les informations essentielles
                avant de choisir votre séjour.
              </p>
            </article>
          </div>
        </section>
      </main>

      <PiedDePage />
    </>
  );
}