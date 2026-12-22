
import { Routes, Route } from 'react-router-dom';

import LayoutPrincipal from './layouts/LayoutPrincipal.jsx';

// Pages administration
import TableauBord from './pages/TableauBord.jsx';
import Hotels from './pages/Hotels.jsx';
import Chambres from './pages/Chambres.jsx';
import Clients from './pages/Clients.jsx';
import Reservations from './pages/Reservations.jsx';

// Pages publiques
import Accueil from './pages/Accueil.jsx';
import CatalogueHotels from './pages/CatalogueHotels.jsx';
import DetailsHotel from './pages/DetailsHotel.jsx';
import Reservation from './pages/Reservation.jsx';

function App() {
  return (
    <Routes>
      {/* Partie publique */}
      <Route path="/" element={<Accueil />} />
      <Route path="/hotels" element={<CatalogueHotels />} />
      <Route path="/hotels/:id" element={<DetailsHotel />} />
      <Route path="/reservation" element={<Reservation />} />

      {/* Partie administration */}
      <Route path="/admin" element={<LayoutPrincipal />}>
        <Route index element={<TableauBord />} />
        <Route path="hotels" element={<Hotels />} />
        <Route path="chambres" element={<Chambres />} />
        <Route path="clients" element={<Clients />} />
        <Route path="reservations" element={<Reservations />} />
      </Route>
    </Routes>
  );
}

export default App;
