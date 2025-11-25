// Framer Motion for animations
import { motion } from "framer-motion";
// Link = lets you navigate between React Router pages
import { Link } from "react-router-dom";
import profile from "../images/ProfilePic.JPG";
import "../pages/Hero.css";


// Main Hero Component
function Hero() {
    return (
        // Animated <section> that fades in when page loads
        <motion.section
            className="hero-section"
            style={{
                backgroundImage: `url(${profile})`,   // use your photo as the background
                backgroundSize: "cover",             // image covers entire screen
                backgroundPosition: "center 25%",    // move photo slightly up to show more headroom
                backgroundAttachment: "fixed",       // creates "parallax" effect on scroll
                backgroundRepeat: "no-repeat",
                height: "100vh",                     // full screen height
                width: "100vw",                      // full screen width

                // Flexbox to center everything
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",

                position: "relative",                // allows overlay + positioned text
                color: "white",
                overflow: "hidden",
            }}
            initial={{ opacity: 0 }}                 // starting animation state
            animate={{ opacity: 1 }}                 // ending animation state
            transition={{ duration: 1 }}             // fade in duration
        >

            {/* Dark transparent layer on top of the photo to increase readability */}
            <div className="hero-overlay"></div>


            {/* INTRO TEXT BOX (Your name) */}
            <div
                className="hero-content"
                style={{
                    position: "absolute",
                    top: "40%",              // vertically place the box around top-middle
                    left: "10%",             // move text toward the left of the screen
                    transform: "translateY(-50%)",

                    textAlign: "left",
                    background: "rgba(0,0,0,0.3)",   // semi-transparent black background
                    padding: "20px 30px",
                    borderRadius: "12px",
                    maxWidth: "400px",              // limit width of the text box
                }}
            >
                <h1 className="hero-title">I am Advika Beejawat</h1>
            </div>


            {/* NAVIGATION SQUARE BUTTONS */}
            <div
                className="square-container"
                style={{ marginTop: "60vh" }}  // push squares lower on screen
            >
                {/* Each square links to a new page */}
                <Link to="/about" className="square">About Me</Link>
                <Link to="/spotify" className="square">Spotify</Link>
                <Link to="/hobbies" className="square">Hobbies</Link>
                <Link to="/timeline" className="square">Timeline</Link>
                <Link to="/travel" className="square">Travel Globe</Link>
                <Link to="/visionboard" className="square">Vision Board</Link>
            </div>
        </motion.section>
    );
}

export default Hero;
