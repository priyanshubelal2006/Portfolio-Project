import { Route, Routes } from "react-router"
import Footer from "./components/common/Footer"
import Home from "./pages/Home"
import Navbar from "./components/common/Navbar"
import NotFound from "./pages/NotFound"
import Contact from "./pages/Contact"
import PortfolioPrePreloader from "./pages/PortfolioPreloader"
import WorkPage from "./pages/Work"
import AboutSection from "./pages/AboutSection"

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <PortfolioPrePreloader />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<AboutSection />}></Route>
          <Route path="/work" element={<WorkPage />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </div>
      <Footer />
    </div >

  )
}
export default App