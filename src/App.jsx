
import {Routes, Route } from "react-router-dom";

// Styles
import "./assets/style/header.css"
import "./assets/style/style.css"


// Components
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import About from "./pages/About"
import FarmingGuides from "./pages/FarmingGuides"
import CopyInformation from "./pages/CopyInformation"

function App() {


  return (
    <>
      <Header />
      <main>
        
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/farming-guides" element={<FarmingGuides />} />
            <Route path="/copy-information" element={<CopyInformation />} />
          </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
