import "./css/style.css";
import "./css/bootstrap.min.css";
import "./css/animate.css";
import "./css/animate.min.css";
import "./App.css";
import Header from "./components/header";
import Footer from "./components/fouter";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Home, AboutUs, Contact, Room, Services } from "./page/index";
import Reservation from "./page/reservation";
import Reclamation from "./page/reclamation";
import CreditCard from "./page/paiment";
import Admin from './components/admin';

export default function App() {
  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/rooms" element={<Room />} />
          <Route path="/services" element={<Services />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/reclamation" element={<Reclamation />} />
          <Route path="/paiment" element={<CreditCard />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}
