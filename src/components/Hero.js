import { motion } from "framer-motion";
import profile from '../images/Profile Pic.JPG';


function Hero() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ paddingTop: "120px", textAlign: "center" }}
        >
            <h1>I am Advika Beejawat</h1>
            <p>Welcome to my personal website!</p>
            <img src={profile} className="d-block w-100"  style={{ width: '80%', maxWidth: '400px', height: 'auto', display: 'block', margin: '0 auto' }}  />

        </motion.div>
    );
}

export default Hero;
