import { Link, NavLink } from "react-router-dom";
import { Building2 } from "lucide-react";

export default function EntetePublic() {
  return (
    <header className="entete-public">
      <Link to="/" className="logo">
        <img src=".../public/images/logo.png" alt="SALVADOR" />
    </Link>

      <nav className="navigation-public">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/hotels">Nos hôtels</NavLink>
      </nav>

      <Link to="/admin" className="bouton-administration">
        Administration
      </Link>
    </header>
  );
}