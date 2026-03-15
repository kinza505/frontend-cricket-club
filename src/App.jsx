import { Routes, Route, Outlet } from "react-router-dom"; 
import Nav from "./Layout/Nav.jsx";
import Footer from './Layout/Footer.jsx';
import Home from "./Pages/Home.jsx";
import Services from './Pages/Services.jsx';
import Booking from "./Pages/SportsBooking.jsx"; 
import Contact from './Pages/Contact.jsx';
import Registration from './components/Registration.jsx';
import Login from './components/Login.jsx';
import './src/app.css';
import About from "./Pages/About.jsx";
import AdminDashboard from "./Pages/AdminDashboard.jsx";
import Whatsapp from "./components/Whatsapp.jsx";
import './index.css';
function App() {

  const LayoutWithNavAndFooter = () => {
    return (
      <>
        <Nav />
        <Outlet />
        <Footer />
        <Whatsapp />
      </>
    );
  };
  
  return (
    <>
      <Routes>
        <Route element={<LayoutWithNavAndFooter />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about" element={<About />} />
        </Route>

        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;