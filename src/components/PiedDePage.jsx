import { Link } from "react-router-dom";

export default function PiedDePage() {
  return (
    <footer className="pied-page">
      <div>
        <h2>SALVADOR</h2>
        <p>Votre séjour commence ici.</p>
      </div>

      <div className="liens-pied-page">
        <Link to="/">Accueil</Link>
        <Link to="/hotels">Nos hôtels</Link>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} SALVADOR. Tous droits réservés.
      </p>
    </footer>
  );
}