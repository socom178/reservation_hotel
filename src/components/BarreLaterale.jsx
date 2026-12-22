import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  BedDouble,
  Users,
  CalendarDays,
} from 'lucide-react';

function BarreLaterale() {
  const liens = [
    { nom: 'Tableau de bord', chemin: '/admin', icone: LayoutDashboard },
    { nom: 'Hôtels', chemin: '/admin/hotels', icone: Building2 },
    { nom: 'Chambres', chemin: '/admin/chambres', icone: BedDouble },
    { nom: 'Clients', chemin: '/admin/clients', icone: Users },
    { nom: 'Réservations', chemin: '/admin/reservations', icone: CalendarDays },
    ];

  return (
    <aside className="barre-laterale">
      <div className="logo">SALVADOR</div>

      <p className="menu-titre">MENU PRINCIPAL</p>

      <nav>
        {liens.map((lien) => {
          const Icone = lien.icone;

          return (
            <NavLink
              key={lien.chemin}
              to={lien.chemin}
              end={lien.chemin === '/'}
              className={({ isActive }) =>
                isActive ? 'lien actif' : 'lien'
              }
            >
              <Icone size={19} />
              <span>{lien.nom}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default BarreLaterale;