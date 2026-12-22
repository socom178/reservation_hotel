
import { useEffect, useState } from "react";
import { requeteAPI } from "../services/api.js";

function Clients() {
  const [clients, setClients] = useState([]);
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(true);

  async function chargerClients() {
    try {
      setErreur("");
      const donnees = await requeteAPI("/clients");
      setClients(donnees);
    } catch (e) {
      setErreur(e.message);
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => {
    chargerClients();
  }, []);

  async function supprimerClient(id) {
    if (!window.confirm("Voulez-vous supprimer ce client ?")) return;

    try {
      await requeteAPI(`/clients/${id}`, {
        method: "DELETE",
      });

      await chargerClients();
    } catch (e) {
      setErreur(e.message);
    }
  }

  return (
    <div className="gestion-clients">
      <div className="titre-page">
        <h1>Gestion des clients</h1>
        <p>Consultez les clients enregistrés sur SALVADOR.</p>
      </div>

      <div className="statistique-clients">
        <h3>Nombre total de clients</h3>
        <strong>{clients.length}</strong>
      </div>

      {erreur && <p className="alerte-erreur">{erreur}</p>}

      {chargement ? (
        <p>Chargement des clients...</p>
      ) : clients.length === 0 ? (
        <p>Aucun client enregistré pour le moment.</p>
      ) : (
        <div className="tableau-clients">
          <table>
            <thead>
              <tr>
                <th>Prénom</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.id}>
                  <td>{client.prenom}</td>
                  <td>{client.nom}</td>
                  <td>{client.email}</td>
                  <td>{client.telephone || "Non renseigné"}</td>
                  <td>
                    <button
                      className="bouton-supprimer-client"
                      onClick={() => supprimerClient(client.id)}
                    >
                      Supprimer
                    </button>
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

export default Clients;
