import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar"; import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import SupportUs from "./Pages/SupportUs";
import Contact from "./Pages/Contact";
import DonorRegister from "./Pages/DonorRegister";
import Awareness from "./Pages/Awareness";
import Camp from "./Pages/Camp";
import Gallery from "./Pages/Gallery";
import Camps from "./Pages/Camps";


export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/support" element={<SupportUs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/donor" element={<DonorRegister />} />
                <Route path="/awareness" element={<Awareness />} />
                <Route path="/camp" element={<Camp />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/" element={<Home />} />
                <Route path="/camps" element={<Camps />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}