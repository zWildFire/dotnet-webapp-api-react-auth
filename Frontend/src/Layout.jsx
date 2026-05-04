import { Navbar } from "./components/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import { NavbarResponsive } from "./components/NavbarResponsive";
import { Footer } from "./components/Footer";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { NavbarLoggedIn } from "./components/NavbarLoggedIn";

export function Layout() {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // Routes where to display the logged-in navbar
  const loggedInRoutes = ["/Admin", "/Worker", "/User"];
  const showLoggedInNavbar = user && user.token && loggedInRoutes.includes(location.pathname);

  return (
    <>
        {showLoggedInNavbar ? (
          <NavbarLoggedIn />
        ) : (
          <>
            <Navbar />
            <NavbarResponsive />
          </>
        )}
        <main className="main-content">
          <Outlet />
        </main>
        {!showLoggedInNavbar && <Footer />}
    </>
  );
}

export default Layout;