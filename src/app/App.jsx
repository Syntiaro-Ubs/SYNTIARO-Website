import { useState } from "react";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Toaster } from "./components/ui/sonner";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AboutUs } from "./pages/AboutUs";
import { Career } from "./pages/Career";
import { Home } from "./pages/Home";
import { Innovation } from "./pages/Innovation";
import { LMS } from "./pages/LMS";
import { Login } from "./pages/Login";
import { POS } from "./pages/POS";
import { Product } from "./pages/Product";
import { Services } from "./pages/Services";
import{Marketing} from"./pages/Marketing"

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "about":
        return <AboutUs />;
      case "product":
        return <Product />;
      case "pos":
        return <POS />;
      case "lms":
        return <LMS />;
      case "innovation":
        return <Innovation />;
      case "services":
        return <Services />;
      case "career":
        return <Career />;
        case "marketing":
        return <Marketing />;
      case "login":
        return <Login />;
      default:
        return <Home />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 relative">
        <AnimatedBackground />
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {renderPage()}
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
