// Import the vertical timeline components from the library
// VerticalTimeline = wrapper for timeline
// VerticalTimelineElement = each point on the timeline
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
// Import default styles for the timeline library
import "react-vertical-timeline-component/style.min.css";
import { motion } from "framer-motion";
import "../components/Timeline.css";
import timelineBG from "../images/TimelineBG.png";
import NavBtns from "./NavBtns";

// Main Timeline Component
function Timeline() {
    return (
        // Animated page section that fades in on load
        <motion.section
            className="timeline-section"
            style={{
                backgroundImage: `url(${timelineBG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
            initial={{ opacity: 0 }}      // start invisible
            animate={{ opacity: 1 }}      // fade in
            transition={{ duration: 1 }}  // fade duration = 1 sec
        >
            {/* Transparent overlay for darkening the background */}
            <div className="timeline-overlay"></div>

            <div className="timeline-content">
                <h1>My Journey</h1>

                {/* Container that holds the entire vertical timeline */}
                <VerticalTimeline lineColor="rgba(255, 255, 255, 0.4)">

                    {/* TIMELINE EVENT 1*/}
                    <VerticalTimelineElement
                        className="timeline-element"
                        contentStyle={{
                            background: "rgba(255, 255, 255, 0.15)", // frosted glass effect
                            color: "#fff",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                            backdropFilter: "blur(6px)",
                            borderRadius: "18px",
                        }}
                        contentArrowStyle={{
                            borderRight: "7px solid rgba(255,255,255,0.4)",
                        }}
                        date="2015"
                        iconStyle={{
                            background: "rgba(255, 255, 255, 0.4)",
                            color: "#fff",
                        }}
                    >
                        <h3>Started Music</h3>
                        <p>
                            My grandfather played the violin and introduced me to the instrument at a young age.
                        </p>
                    </VerticalTimelineElement>


                    {/* TIMELINE EVENT 2 */}
                    <VerticalTimelineElement
                        className="timeline-element"
                        contentStyle={{
                            background: "rgba(255, 255, 255, 0.15)",
                            color: "#fff",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                            backdropFilter: "blur(6px)",
                            borderRadius: "18px",
                        }}
                        contentArrowStyle={{
                            borderRight: "7px solid rgba(255,255,255,0.4)",
                        }}
                        date="2018"
                        iconStyle={{
                            background: "rgba(255, 255, 255, 0.4)",
                            color: "#fff",
                        }}
                    >
                        <h3>First International Travel</h3>
                        <p>
                            I traveled to India with my grandfather and played alongside him at local talent shows.
                            I was amazed by the culture and the new experiences.
                        </p>
                    </VerticalTimelineElement>


                    {/* TIMELINE EVENT 3 */}
                    <VerticalTimelineElement
                        className="timeline-element"
                        contentStyle={{
                            background: "rgba(255, 255, 255, 0.15)",
                            color: "#fff",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                            backdropFilter: "blur(6px)",
                            borderRadius: "18px",
                        }}
                        contentArrowStyle={{
                            borderRight: "7px solid rgba(255,255,255,0.4)",
                        }}
                        date="2022"
                        iconStyle={{
                            background: "rgba(255, 255, 255, 0.4)",
                            color: "#fff",
                        }}
                    >
                        <h3>Dance Shows</h3>
                        <p>
                            I made new friends in India and competed in dance competitions both inside
                            and outside my school.
                        </p>
                    </VerticalTimelineElement>


                    {/* TIMELINE EVENT 4 */}
                    <VerticalTimelineElement
                        className="timeline-element"
                        contentStyle={{
                            background: "rgba(255, 255, 255, 0.15)",
                            color: "#fff",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                            backdropFilter: "blur(6px)",
                            borderRadius: "18px",
                        }}
                        contentArrowStyle={{
                            borderRight: "7px solid rgba(255,255,255,0.4)",
                        }}
                        date="2024"
                        iconStyle={{
                            background: "rgba(255, 255, 255, 0.4)",
                            color: "#fff",
                        }}
                    >
                        <h3>Advertising</h3>
                        <p>
                            After moving to the U.S, I created an ad offering violin performances
                            for events like birthdays and anniversaries.
                        </p>
                    </VerticalTimelineElement>


                    {/* ------------------------------------------------------
                        TIMELINE EVENT 5
                       ------------------------------------------------------ */}
                    <VerticalTimelineElement
                        className="timeline-element"
                        contentStyle={{
                            background: "rgba(255, 255, 255, 0.15)",
                            color: "#fff",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                            backdropFilter: "blur(6px)",
                            borderRadius: "18px",
                        }}
                        contentArrowStyle={{
                            borderRight: "7px solid rgba(255,255,255,0.4)",
                        }}
                        date="2025"
                        iconStyle={{
                            background: "rgba(255, 255, 255, 0.4)",
                            color: "#fff",
                        }}
                    >
                        <h3>Currently</h3>
                        <p>
                            I’ve now performed at 5 events and continue to offer my services
                            for anyone interested in booking a violin performance!
                        </p>
                    </VerticalTimelineElement>

                </VerticalTimeline>
            </div>

            <NavBtns
                back="/hobbies"
                next="/travel"
            />
        </motion.section>
    );
}

export default Timeline;
