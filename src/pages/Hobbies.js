// React hook: useState lets us remember which hobby was clicked
import { useState } from "react";
import { motion } from "framer-motion";
// Modal component from React-Bootstrap (popup window)
import { Modal } from "react-bootstrap";
import "../pages/Hobbies.css";
import dancing from "../images/DancingHobby.JPG";
import traveling from "../images/TravelingHobby.JPG";
import violin from "../images/ViolinHobby.JPG";
import hobbiesBG from "../images/HobbiesBG.png";
import NavBtns from "../components/NavBtns";


// Main Hobbies Component
function Hobbies() {

    // List of hobby objects (image, title, description)
    const hobbies = [
        {
            img: dancing,
            title: "Dancing",
            description: "Dancing lets me express creativity while staying active. I enjoy Bollywood and freestyle dances."
        },
        {
            img: violin,
            title: "Playing Violin",
            description: "Playing violin helps me relax and focus. I love classical music and learning new pieces."
        },
        {
            img: traveling,
            title: "Traveling",
            description: "Traveling introduces me to new cultures, foods, and experiences. Every trip becomes a new set of memories to keep for a lifetime."
        },
    ];

    // State to track which hobby is currently selected (clicked)
    // When null → no modal is open
    // When set to a hobby object → modal opens
    const [selectedHobby, setSelectedHobby] = useState(null);


    return (
        // Animated page fade-in
        <motion.section
            className="hobbies-section"
            style={{
                backgroundImage: `url(${hobbiesBG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            {/* Dark overlay for contrast */}
            <div className="hobbies-overlay"></div>


            {/* Page content container */}
            <div className="hobbies-content">
                <h1>My Hobbies</h1>
                <p>Activities that inspire and recharge me</p>

                {/* Gallery of hobby items */}
                <div className="hobbies-gallery">
                    {hobbies.map((hobby, index) => (
                        <motion.div
                            key={index}
                            className="hobby-item"

                            // Animation when hovering over a hobby card
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 200 }}

                            // When clicked → open modal with this hobby’s data
                            onClick={() => setSelectedHobby(hobby)}
                            style={{ cursor: "pointer" }}
                        >
                            {/* Hobby image */}
                            <img src={hobby.img} alt={hobby.title} />

                            {/* Hobby title under image */}
                            <div className="hobby-title">
                                {hobby.title + "  (Click me!)"}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>


            {/* AESTHETIC POP-UP MODAL (opens when a hobby is clicked)*/}
            <Modal
                className="hobby-modal"
                show={selectedHobby !== null}           // true → modal shows
                onHide={() => setSelectedHobby(null)}   // closes modal
                centered                                // center screen
                backdropClassName="modal-backdrop-blur" // blurred background
            >
                <Modal.Header closeButton>
                    {/* Optional chaining (?.) ensures no crash if null */}
                    <Modal.Title>{selectedHobby?.title}</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <p>{selectedHobby?.description}</p>
                </Modal.Body>
            </Modal>

            <NavBtns
                back="/spotify"
                next="/timeline"
            />
        </motion.section>
    );
}

export default Hobbies;
