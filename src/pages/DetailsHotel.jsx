
import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  MapPin,
  ArrowLeft,
  BedDouble,
  Users,
  CalendarDays,
  Building2,
} from "lucide-react";

import EntetePublic from "../components/EntetePublic.jsx";
import PiedDePage from "../components/PiedDePage.jsx";
import { requeteAPI } from "../services/api.js";

export default function DetailsHotel() {
  const { id } = useParams();
  const [parametres] = useSearchParams();

  const dateArrivee = parametres.get("date_arrivee") || "";
  const dateDepart = parametres.get("date_depart") || "";
  const datesRenseignees = dateArrivee && dateDepart;

  const [hotel, setHotel] = useState(null);
  const [chambres, setChambres] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    async function chargerDetails() {
      setChargement(true);
      setErreur("");

      try {
        const [donneesHotel, toutesLesChambres] = await Promise.all([
          requeteAPI(`/hotels/${id}`),
          datesRenseignees
            ? requeteAPI(
                `/reservations/disponibles?date_arrivee=${dateArrivee}&date_depart=${dateDepart}`
              )
            : requeteAPI("/chambres"),
        ]);

        setHotel(donneesHotel);

        const chambresHotel = toutesLesChambres.filter(
          (chambre) => Number(chambre.hotel?.id) === Number(id)
        );

        setChambres(chambresHotel);
      } catch (erreur) {
        setErreur(erreur.message || "Impossible de charger cet hôtel.");
      } finally {
        setChargement(false);
      }
    }

    chargerDetails();
  }, [id, dateArrivee, dateDepart]);

  return (
    <>
      <EntetePublic />

      <main className="details-hotel">
        <Link to="/hotels" className="retour-accueil">
          <ArrowLeft size={17} />
          Retour aux hôtels
        </Link>

        {chargement && (
          <div className="etat-details">
            Chargement des informations de l'hôtel...
          </div>
        )}

        {!chargement && erreur && (
          <div className="etat-details erreur-catalogue">
            {erreur}
          </div>
        )}

        {!chargement && !erreur && hotel && (
          <>
            <section className="presentation-hotel">
              {hotel.image_url ? (
                <img src={hotel.image_url} alt={hotel.name} />
              ) : (
                <div className="image-details-vide">
                  <Building2 size={65} />
                </div>
              )}

              <div className="informations-details">
                <span className="localisation-catalogue">
                  <MapPin size={17} />
                  {hotel.city}
                </span>

                <h1>{hotel.name}</h1>
                <p className="adresse-details">{hotel.address}</p>

                <p className="description-details">
                  {hotel.description ||
                    "Découvrez les chambres de cet établissement."}
                </p>

                <div className="resume-hotel">
                  <span>
                    <BedDouble size={19} />
                    {chambres.length} chambre(s)
                  </span>

                  <span>
                    <Building2 size={19} />
                    Établissement hôtelier
                  </span>
                </div>
              </div>
            </section>

            <section className="section-chambres-hotel">
              <div className="entete-section">
                <div>
                  <span className="surtitre-section">
                    NOS HÉBERGEMENTS
                  </span>

                  <h2>
                    {datesRenseignees
                      ? "Chambres disponibles"
                      : "Les chambres de cet hôtel"}
                  </h2>

                  <p>
                    {datesRenseignees
                      ? `Disponibilités du ${dateArrivee} au ${dateDepart}.`
                      : "Découvrez les différentes chambres proposées."}
                  </p>
                </div>
              </div>

              {chambres.length === 0 ? (
                <div className="aucun-hotel">
                  <BedDouble size={40} />
                  <h3>Aucune chambre disponible</h3>
                  <p>
                    {datesRenseignees
                      ? "Aucune chambre n'est disponible pour cette période."
                      : "Cet établissement ne propose pas encore de chambre."}
                  </p>
                </div>
              ) : (
                <div className="grille-chambres-public">
                  {chambres.map((chambre) => (
                    <article className="carte-chambre-public" key={chambre.id}>
                      <div className="icone-chambre-public">
                        <BedDouble size={35} />
                      </div>

                      <div className="contenu-chambre-public">
                        <span className="type-chambre">
                          {chambre.type}
                        </span>

                        <h3>Chambre {chambre.numero}</h3>

                        <p>
                          {chambre.description ||
                            "Une chambre pour votre séjour."}
                        </p>

                        <div className="capacite-chambre">
                          <Users size={17} />
                          {chambre.capacity} personne(s)
                        </div>

                        <div className="prix-chambre">
                          <strong>
                            {Number(chambre.prix).toLocaleString("fr-FR")} FCFA
                          </strong>
                          <span>/ nuit</span>
                        </div>

                        <Link
                          to={`/reservation?chambre_id=${chambre.id}${
                            datesRenseignees
                              ? `&date_arrivee=${dateArrivee}&date_depart=${dateDepart}`
                              : ""
                          }`}
                          className="bouton-reserver"
                        >
                          <CalendarDays size={18} />
                          Réserver cette chambre
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <PiedDePage />
    </>
  );
}
