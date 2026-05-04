
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { Layout } from "./Layout"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Locations from "./pages/Locations"
import Results from "./pages/Results"
import Analyses from "./pages/Analyses"
import { AnimatePresence } from "framer-motion";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import EmailVerified from "./components/EmailVerified";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./context/ProtectedRoute";
import User from "./pages/User";
import Worker from "./pages/Worker";
import Admin from "./pages/Admin";
import { Toaster } from 'react-hot-toast';
import { LoadScript } from '@react-google-maps/api';
// import { LifeLine } from "react-loading-indicators";

function App() {

  return (
      <AuthProvider>
        <Toaster />
        <Router>
          <AnimatePresence mode="wait">
            <Routes>
              <Route element={<Layout />}>
                {/* ...public routes... */}
                <Route path="/" element={<Home />} />
                <Route path="/Contact" element={<Contact />} />
                <Route path="/About" element={<About />} />
                <Route path="/Locations" element={<Locations />} />
                <Route path="/Results" element={<Results />} />
                <Route path="/Analyses" element={<Analyses />} />
                <Route path="/ForgotPassword" element={<ForgotPassword />} />
                <Route path="/ResetPassword" element={<ResetPassword />} />
                <Route path="/EmailVerified" element={<EmailVerified />} />

                {/* ...restricted routes... */}
                <Route
                  path="/Admin"
                  element={ <ProtectedRoute requiredRole={["Admin"]}> <Admin /> </ProtectedRoute> }
                />
                <Route
                  path="/Worker"
                  element={<ProtectedRoute requiredRole={["LabTechnician"]}> <Worker /> </ProtectedRoute>}
                />
                <Route
                  path="/User"
                  element={<ProtectedRoute requiredRole={["Patient"]}> <User /> </ProtectedRoute>}
                />
                
              </Route>
            </Routes>
          </AnimatePresence>
          <LoadScript googleMapsApiKey="AIzaSyA7Ys6jlFMyrUV-cTDBqbwtqTjwQah8UQ8"/>
        </Router>
      </AuthProvider>
  );
}

export default App;
