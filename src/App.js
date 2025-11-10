import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Spotify from "./components/Spotify";
import Hobbies from "./components/Hobbies";
import About from "./components/About";
import Timeline from "./components/Timeline";

function App() {
    return (
        <Router>
            <NavBar />
            <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/about" element={<About />} />
                <Route path="/spotify" element={<Spotify />} />
                <Route path="/hobbies" element={<Hobbies />} />
                {/*<Route path="/timeline" element={<Timeline />} />*/}
            </Routes>
        </Router>
    );
}

export default App;
