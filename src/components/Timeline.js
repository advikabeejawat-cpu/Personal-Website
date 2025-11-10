import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { motion } from "framer-motion";

function Timeline() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <h2 className="text-center mt-5">My Journey</h2>

            <VerticalTimeline lineColor="#222">
                <VerticalTimelineElement
                    contentStyle={{ background: "#f5f5f5", color: "#000" }}
                    date="2010 - Present"
                    iconStyle={{ background: "#000" }}
                >
                    <h3>Started Music</h3>
                    <p>Talk about how you got into violin, dance, or whatever hobby.</p>
                </VerticalTimelineElement>

                <VerticalTimelineElement
                    contentStyle={{ background: "#e1f1ff", color: "#000" }}
                    date="2024"
                    iconStyle={{ background: "#000" }}
                >
                    <h3>First Coding Project</h3>
                    <p>A quick summary of your project or why coding clicked for you.</p>
                </VerticalTimelineElement>
            </VerticalTimeline>
        </motion.div>
    );
}

export default Timeline;
