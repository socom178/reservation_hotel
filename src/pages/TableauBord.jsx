import { useEffect, useState } from 'react';
import {
  Building2,
  BedDouble,
  Users,
  CalendarDays,
} from 'lucide-react';

import { requeteAPI } from '../services/api.js';

function TableauBord() {
  const [statistiques, setStatistiques] = useState([
    { titre: 'Hôtels', valeur: 0, icone: Building2 },
    { titre: 'Chambres', valeur: 0, icone: BedDouble },
    { titre: 'Clients', valeur: 0, icone: Users },
    { titre: 'Réservations', valeur: 0, icone: CalendarDays },
  ]);

  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function chargerStatistiques() {
      try {
        const [hotels, chambres, clients, reservations] = await Promise.all([
          requeteAPI('/hotels'),
          requeteAPI('/chambres'),
          requeteAPI('/clients'),
          requeteAPI('/reservations'),
        ]);

        setStatistiques([
          { titre: 'Hôtels', valeur: hotels.length, icone: Building2 },
          { titre: 'Chambres', valeur: chambres.length, icone: BedDouble },
          { titre: 'Clients', valeur: clients.length, icone: Users },
          { titre: 'Réservations', valeur: reservations.length, icone: CalendarDays },
        ]);
      } catch (error) {
        setErreur('Impossible de charger les statistiques.');
        console.error(error);
      } finally {
        setChargement(false);
      }
    }

    chargerStatistiques();
  }, []);

  return (
    <div>
      <div className="titre-page">
        <h1>Tableau de bord</h1>
        <p>Vue générale des activités.</p>
      </div>

      {chargement && <p>Chargement des statistiques...</p>}

      {erreur && <p>{erreur}</p>}

      <div className="grille-statistiques">
        {statistiques.map((stat) => {
          const Icone = stat.icone;

          return (
            <div className="carte-statistique" key={stat.titre}>
              <div className="icone-statistique">
                <Icone size={24} />
              </div>

              <div>
                <p>{stat.titre}</p>
                <h2>{stat.valeur}</h2>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TableauBord;