import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Hero from "./pages/Hero";
import Spotify from "./components/Spotify";
import Hobbies from "./pages/Hobbies";
import About from "./pages/About";
import Timeline from "./components/Timeline";
import Travel from "./pages/Travel";
import VisionBoard from "./pages/VisionBoard";
import ProgressBar from "./components/ProgressBar";



import "./App.css";

function App() {
    return (
        <Router>
            {/* Navbar appears on all pages */}
            <NavBar />

            {/* Main Routes */}
            <div className="app-container">
                <Routes>
                    <Route path="/" element={<Hero />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/spotify" element={<Spotify />} />
                    <Route path="/hobbies" element={<Hobbies />} />
                    <Route path="/timeline" element={<Timeline />} />
                    <Route path="/travel" element={<Travel />} />
                    <Route path="/visionboard" element={<VisionBoard />} />
                </Routes>
                <ProgressBar></ProgressBar>
            </div>
        </Router>
    );
}

export default App;
