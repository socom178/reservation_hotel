
import { useEffect, useState } from "react";
import { requeteAPI } from "../services/api.js";

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  async function chargerReservations() {
    try {
      setErreur("");
      const donnees = await requeteAPI("/reservations");
      setReservations(donnees);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    chargerReservations();
  }, []);

  async function annulerReservation(id) {
    if (!window.confirm("Voulez-vous annuler cette réservation ?")) {
      return;
    }

    try {
      setErreur("");
      setMessage("");

      await requeteAPI(`/reservations/${id}/annuler`, {
        method: "PATCH",
      });

      setMessage("Réservation annulée avec succès.");
      await chargerReservations();
    } catch (e) {
      setErreur(e.message);
    }
  }

  function afficherDate(date) {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("fr-FR");
  }

  return (
    <div className="gestion-reservations">
      <div className="titre-page">
        <h1>Gestion des réservations</h1>
        <p>Consultez et gérez les réservations des clients.</p>
      </div>

      <div className="statistiques-reservations">
        <div>
          <span>Total des réservations</span>
          <strong>{reservations.length}</strong>
        </div>

        <div>
          <span>Confirmées</span>
          <strong>
            {reservations.filter(
              (r) => r.statut !== "annulée"
            ).length}
          </strong>
        </div>

        <div>
          <span>Annulées</span>
          <strong>
            {reservations.filter(
              (r) => r.statut === "annulée"
            ).length}
          </strong>
        </div>
      </div>

      {erreur && <p className="alerte-erreur">{erreur}</p>}
      {message && <p className="alerte-succes">{message}</p>}

      {chargement ? (
        <p>Chargement des réservations...</p>
      ) : reservations.length === 0 ? (
        <p>Aucune réservation enregistrée pour le moment.</p>
      ) : (
        <div className="tableau-reservations">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Hôtel</th>
                <th>Chambre</th>
                <th>Arrivée</th>
                <th>Départ</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>
                    {reservation.client?.prenom}{" "}
                    {reservation.client?.nom}
                  </td>

                  <td>
                    {reservation.chambre?.hotel?.name || "-"}
                  </td>

                  <td>
                    {reservation.chambre?.numero || "-"}
                  </td>

                  <td>{afficherDate(reservation.date_arrivee)}</td>

                  <td>{afficherDate(reservation.date_depart)}</td>

                  <td>
                    <span
                      className={
                        reservation.statut === "annulée"
                          ? "statut-annule"
                          : "statut-confirme"
                      }
                    >
                      {reservation.statut}
                    </span>
                  </td>

                  <td>
                    {reservation.statut !== "annulée" && (
                      <button
                        className="bouton-annuler-reservation"
                        onClick={() => annulerReservation(reservation.id)}
                      >
                        Annuler
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Reservations;
