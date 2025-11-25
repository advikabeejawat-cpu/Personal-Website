import { motion } from "framer-motion";
import "../pages/About.css";
import younger from "../images/YoungerMe.png";
import current from "../images/CurrentMe.png";
import aboutBG from "../images/AboutBG.png";
import cruise from "../images/CruisePic.png";
import NavBtns from "../components/NavBtns";





function About() {
    return (
        <motion.section
            className="about-section"
            style={{
                backgroundImage: `url(${aboutBG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            {/*<BackButton Back To Home></BackButton>*/}
            <div className="about-overlay"></div>

            <div className="about-content">
                <h1>About Me</h1>

                <div className="about-body">
                    <div className="about-text">
                        <p>
                            My name is Advika Beejawat and I am a junior at Conant High School.
                            I am fluent in both English and Hindi.
                            I am passionate about computer science and introducing others to it as well.
                            My favorite part about coding is that there is logic behind every single line and there are many ways to reach to the same output.
                            I am driven by the idea of creating applications that people will find useful and frequently use.
                        </p>
                    </div>

                    <div className="about-collage">
                        <img
                            src={younger}
                            alt="Younger Advika"
                            className="collage-img img1"
                        />
                        <img
                            src={current}
                            alt="Current Advika"
                            className="collage-img img2"
                        />
                        <img
                            src={cruise}
                            alt="Cruise Advika"
                            className="collage-img img3"
                        />
                    </div>
                </div>
            </div>

            <NavBtns
                back="/"
                next="/spotify"
            />
        </motion.section>


    );
}

export default About;
