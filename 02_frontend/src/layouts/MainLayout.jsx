import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer";
import "./MainLayout.css";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <main className="main-content">
        {children}
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;