import { motion } from "framer-motion";
import younger from '../images/Younger Me.JPG';


function About() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ paddingTop: "120px", textAlign: "center" }}
        >
            <h2>About Me</h2>
            <p> I am a junior at Conant High School and I want
            to achieve a career in a field related to Computer Science</p>
            <p> I hope to attend Urbana-Champaign or Wisconsin-Madison</p>
            <img src={younger} className="d-block w-100"  style={{ width: '80%', maxWidth: '400px', height: 'auto', display: 'block', margin: '0 auto' }}  />

        </motion.div>
    );
}

export default About;
