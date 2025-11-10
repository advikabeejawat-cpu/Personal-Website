import { Carousel } from "react-bootstrap";
import { motion } from "framer-motion";
import "../App.css";

import dancing from '../images/Dancing Hobby.JPG';
import traveling from '../images/Traveling Hobby.JPG';
import violin from '../images/Violin Hobby.JPG';



function Hobbies() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ paddingTop: "120px", textAlign: "center" }}
        >
            <h2>My Hobbies</h2>
            <Carousel style={{ width: "50%", margin: "auto", marginTop: "40px" }}>
                <Carousel.Item>
                    <img src={dancing} className="d-block w-100" alt="Dancing" style={{ width: '500px', height: '500px' }} />
                </Carousel.Item>

                <Carousel.Item>
                    <img src={violin} className="d-block w-100" alt="Violin" style={{ width: '500px', height: '500px' }}/>
                </Carousel.Item>

                <Carousel.Item>
                    <img src={traveling} className="d-block w-100" alt="Traveling" style={{ width: '500px', height: '500px' }}/>
                </Carousel.Item>
            </Carousel>
        </motion.div>
    );
}

export default Hobbies;
