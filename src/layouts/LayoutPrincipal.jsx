import { Outlet } from 'react-router-dom';
import BarreLaterale from '../components/BarreLaterale.jsx';

function LayoutPrincipal() {
  return (
    <div className="application">
      <BarreLaterale />

      <main className="contenu-principal">
        <header className="barre-haute">
          <div>
            <h2>Administration</h2>
            <p>Gestion de SALVADOR</p>
          </div>

          <div className="profil">
            <span>Administrateur</span>
            <div className="avatar">A</div>
          </div>
        </header>

        <section className="zone-pages">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default LayoutPrincipal;